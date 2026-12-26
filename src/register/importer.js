import { clock } from '../clock.js';
import { parseCsv } from '../csv.js';
import { weekdayOf } from '../ist.js';
import { priceFor } from '../tariff.js';
import { getPitch, makeSlotId, openHoursOf } from '../venues.js';
import { isCancelled, normalisePhone, parseDate, parsePaid, parsePitch, parseRecurrence, parseTimeRange } from './parse.js';
export const GO_LIVE='2026-12-15';
export const OUTCOMES=['IMPORTED','DUPLICATE','CONFLICT_ONLINE','CONFLICT_REGISTER','PAST','CLOSED','CANCELLED','BAD_DATE','BAD_TIME','UNKNOWN_PITCH','NEEDS_PHONE'];
export function refFor(rowNo,slotId){const m=/^(.+)-(\d{4})-(\d{2})-(\d{2})-(\d{2})$/.exec(slotId);return `RG-${String(rowNo).padStart(4,'0')}-${m[2]}${m[3]}${m[4]}-${m[5]}`;}
export function addDays(date,n){const d=new Date(`${date}T00:00:00Z`);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function datesFor(date,rec){if(!rec)return [date];const out=[];for(let d=date;d<=rec.until;d=addDays(d,1))if(rec.days.includes(weekdayOf(d)))out.push(d);return out;}
export function importRegister(db,csvText){
 const rows=parseCsv(csvText).map(r=>({...r,rowNo:Number(r.row_no)})).sort((a,b)=>String(a.entered_at).localeCompare(String(b.entered_at))||a.rowNo-b.rowNo);
 const report=[]; db.exec('BEGIN IMMEDIATE');
 try{
  for(const r of rows){let outcome=null;const addRow=(o,n='')=>report.push({rowNo:r.rowNo,slotId:'',outcome:o,bookingRef:'',note:n});
   if(isCancelled(r.notes)){addRow('CANCELLED');continue;}
   const date=parseDate(r.date), recurrence=parseRecurrence(r.notes);if(!date||recurrence==='BAD'){addRow('BAD_DATE','Check the date or repeat note.');continue;}
   const hours=parseTimeRange(r.time);if(!hours){addRow('BAD_TIME','Check the time range.');continue;}
   const pitchId=parsePitch(r.venue,r.court);if(!pitchId){addRow('UNKNOWN_PITCH','Check venue and court.');continue;}
   const phone=normalisePhone(r.phone);if(!phone){addRow('NEEDS_PHONE','Add a valid mobile number.');continue;}
   const pitch=getPitch(pitchId);const allDates=datesFor(date,recurrence);if(!allDates.length){addRow('BAD_DATE','Repeat does not produce any dates.');continue;}
   const paid=parsePaid(r.paid);let advance=recurrence?0:paid.paise;
   for(const d of allDates.sort()){for(const hour of [...hours].sort((a,b)=>a-b)){
    const slotId=makeSlotId(pitchId,d,hour), bookingRef=refFor(r.rowNo,slotId);
    const line=(o,ref='',note='')=>report.push({rowNo:r.rowNo,slotId,outcome:o,bookingRef:ref,note});
    if(d<GO_LIVE){line('PAST');continue;}
    if(!openHoursOf(pitch.venue,d).includes(hour)){line('CLOSED');continue;}
    const own=db.prepare("SELECT ref FROM bookings WHERE ref=? AND status='booked'").get(bookingRef);
    if(own){line('IMPORTED',bookingRef);continue;}
    const existing=db.prepare("SELECT ref,phone,source FROM bookings WHERE slot_id=? AND status='booked'").get(slotId);
    if(existing){if(existing.phone===phone)line('DUPLICATE',existing.ref);else if(existing.source==='online')line('CONFLICT_ONLINE',existing.ref);else line('CONFLICT_REGISTER',existing.ref);continue;}
    const amount=priceFor(pitchId,d,hour);let paidPaise=0;
    if(!recurrence){if(paid.kind==='full')paidPaise=amount;else if(paid.kind==='advance'){paidPaise=Math.min(amount,advance);advance-=paidPaise;}}
    db.prepare(`INSERT INTO bookings (ref,slot_id,pitch_id,date,hour,customer_name,phone,amount_paise,paid_paise,source,register_row,status,created_at)
      VALUES (?,?,?,?,?,?,?,?,?,'register',?,'booked',?)`).run(bookingRef,slotId,pitchId,d,hour,String(r.customer??'').trim()||'(no name)',phone,amount,paidPaise,r.rowNo,clock.now());
    line('IMPORTED',bookingRef);
   }}
  }
  db.exec('COMMIT');
 }catch(e){db.exec('ROLLBACK');throw e;}
 return report.sort((a,b)=>a.rowNo-b.rowNo||a.slotId.localeCompare(b.slotId));
}
