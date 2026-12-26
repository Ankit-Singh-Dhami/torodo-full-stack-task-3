export { normalisePhone } from '../phone.js';
import { normalisePhone } from '../phone.js';

const MONTHS = {jan:1,january:1,feb:2,february:2,mar:3,march:3,apr:4,april:4,may:5,jun:6,june:6,jul:7,july:7,aug:8,august:8,sep:9,sept:9,september:9,oct:10,october:10,nov:11,november:11,dec:12,december:12};
function valid(y,m,d) { const x=new Date(Date.UTC(y,m-1,d)); return x.getUTCFullYear()===y && x.getUTCMonth()===m-1 && x.getUTCDate()===d ? `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}` : null; }
export function parseDate(text) {
  const s=String(text??'').trim().toLowerCase(); let m;
  if ((m=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s))) return valid(+m[1],+m[2],+m[3]);
  if ((m=/^(\d{1,2})[/-](\d{1,2})[/-](\d{2}|\d{4})$/.exec(s))) return valid(m[3].length===2?2000+ +m[3]:+m[3],+m[2],+m[1]);
  let day,mon,year;
  if ((m=/^(\d{1,2})[- ]([a-z]+)(?:[- ,]+(\d{2}|\d{4}))?$/.exec(s))) { day=+m[1]; mon=MONTHS[m[2]]; year=m[3]?(m[3].length===2?2000+ +m[3]:+m[3]):(mon===12?2026:mon===1?2027:null); }
  else if ((m=/^([a-z]+)\s+(\d{1,2})(?:[, -]+(\d{2}|\d{4}))?$/.exec(s))) { mon=MONTHS[m[1]]; day=+m[2]; year=m[3]?(m[3].length===2?2000+ +m[3]:+m[3]):(mon===12?2026:mon===1?2027:null); }
  if (!mon || !year) return null; return valid(year,mon,day);
}
export function parseTimeRange(text) {
 const s=String(text??'').trim().toLowerCase().replace(/noon/g,'pm').replace(/\s*(?:to|[-–—])\s*/g,'|');
 const parts=s.split('|'); if(parts.length>2 || !parts[0]) return null;
 const parse=(v)=>{const m=/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/.exec(v.trim()); if(!m || (m[2]&&m[2]!=='00')) return null; return {h:+m[1],ap:m[3]||null};};
 let a=parse(parts[0]), b=parts.length===2?parse(parts[1]):null; if(!a || (parts.length===2&&!b)) return null;
 const has=!!(a.ap||b?.ap); const conv=(o,ap,isEnd)=>{ if(!has){if(o.h<0||o.h>24||o.ap)return null;return o.h;} if(!ap || o.h<1||o.h>12)return null; if(o.h===12)return ap==='am'?(isEnd?24:0):12; return o.h+(ap==='pm'?12:0); };
 let start,end;
 if(!b){ if(a.ap) start=conv(a,a.ap,false); else start=a.h; end=start+1; }
 else if(a.ap&&b.ap){start=conv(a,a.ap,false);end=conv(b,b.ap,true);}
 else if(!a.ap&&b.ap){end=conv(b,b.ap,true); start=conv(a,b.ap,false); if(start>=end) start=conv(a,b.ap==='am'?'pm':'am',false);}
 else if(a.ap&&!b.ap){start=conv(a,a.ap,false); end=conv(b,a.ap,true);}
 else {start=a.h;end=b.h;}
 if(!Number.isInteger(start)||!Number.isInteger(end)||start<0||end>24||end<=start||end-start>3||start>23) return null;
 return Array.from({length:end-start},(_,i)=>start+i);
}
export function parsePitch(venueText,courtText){const n=x=>String(x??'').toLowerCase().replace(/[\s._-]/g,'');const v=n(venueText),c=n(courtText); if(['vn','vijaynagar'].includes(v)){if(['box1','b1','c1','cricket1','cricketbox1'].includes(c))return 'VN-C1';if(['box2','b2','c2','cricket2','cricketbox2'].includes(c))return 'VN-C2';} if(v==='rau'){if(['cricket','box','c1','cricketbox','boxcricket'].includes(c))return 'RAU-C1';if(['football','fb','futsal','5s','5aside','f1'].includes(c))return 'RAU-F1';}if(['pl','palasia'].includes(v)&&['','rooftop','terrace','football','f1','fb'].includes(c))return 'PL-F1';return null;}
export function isCancelled(notes){const s=String(notes??'').toLowerCase();return /\bcancel\w*\b|\bcxl\b|\bshifted\s+to\b/.test(s);}
export function parseRecurrence(notes){const s=String(notes??'').trim();if(!/\b(every|weekly)\b/i.test(s))return null;const m=/\b(?:every|weekly)\s+(.+?)\s+\btill\s+(.+)$/i.exec(s);if(!m)return 'BAD';const dayMap={mon:'Mon',tue:'Tue',tues:'Tue',wed:'Wed',thu:'Thu',thur:'Thu',thurs:'Thu',fri:'Fri',sat:'Sat',sun:'Sun'};const tokens=m[1].toLowerCase().split(/\s*(?:,|&|\/|\band\b)\s*/).filter(Boolean);const days=[];for(const t of tokens){const key=Object.keys(dayMap).find(k=>t===k || (t.length>=3 && k===t.slice(0,k.length)));if(!key)return 'BAD';if(!days.includes(dayMap[key]))days.push(dayMap[key]);}const until=parseDate(m[2]);if(!days.length||!until)return 'BAD';return {days,until};}
export function parsePaid(text){const s=String(text??'').trim().toLowerCase();if(/^(y|yes|paid|full|done)\b/.test(s))return {kind:'full',paise:0};if(/(?:adv|advance)/.test(s)){const m=/(?:₹|rs\.?\s*)?([\d,]+(?:\.\d{1,2})?)\s*(?:rs\.?\s*)?(?:adv|advance)\b|\b(?:adv|advance)\s*(?:₹|rs\.?\s*)?([\d,]+(?:\.\d{1,2})?)/i.exec(s);if(m){const n=Number((m[1]||m[2]).replace(/,/g,''));if(Number.isFinite(n))return {kind:'advance',paise:Math.round(n*100)};}}return {kind:'none',paise:0};}
