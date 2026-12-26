// YOUR tests. Add at least 6 tests here for rules the provided tests do not cover.
// Name each test after the rule it checks, for example "4.2 PAST beats CLOSED".
//
// Ideas: a repeat whose first date is not one of its weekdays; a repeat that crosses
// into January; '12-1 pm'; a phone written as '91 98260 11001'; a register row that
// clashes with a website booking made by the same number; DUPLICATE versus
// CONFLICT_REGISTER when two rows have the same entered_at; the late 23:00 slot on a
// Friday; a payment that makes the due amount exactly 0.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDate } from '../src/register/parse.js';

test('example: 3.1 a two-digit year means 20xx', () => {
  assert.equal(parseDate('01/01/27'), '2027-01-01');
});
import { parsePaid, parsePitch, parseRecurrence, parseTimeRange, isCancelled, normalisePhone } from '../src/register/parse.js';
import { freshDb, SAMPLE_CSV } from './helpers.js';
import { importRegister } from '../src/register/importer.js';

test('3.2 twelve-to-one pm is a one-hour afternoon range', () => {
  assert.deepEqual(parseTimeRange('12-1 pm'), [12]);
});
test('3.4 phone numbers with the 91 country prefix are normalised', () => {
  assert.equal(normalisePhone('91 98260 11001'), '9826011001');
});
test('3.6 a weekly repeat can start before its first matching weekday and cross into January', () => {
  assert.deepEqual(parseRecurrence('every Tue & Thu till 28 Jan'), { days: ['Tue', 'Thu'], until: '2027-01-28' });
});
test('3.3 court aliases ignore dots, spaces, hyphens and underscores', () => {
  assert.equal(parsePitch('Vijay Nagar', 'Cricket_Box-2'), 'VN-C2');
});
test('3.5 shifted from is not cancelled but shifted to is', () => {
  assert.equal(isCancelled('shifted from 19 Dec'), false);
  assert.equal(isCancelled('shifted to 24 Dec'), true);
});
test('4.4 an advance is capped at the price of the first imported slot', () => {
  const { db } = freshDb();
  importRegister(db, SAMPLE_CSV);
  const first = db.prepare('SELECT paid_paise, amount_paise FROM bookings WHERE ref=?').get('RG-0902-20261219-18');
  const second = db.prepare('SELECT paid_paise FROM bookings WHERE ref=?').get('RG-0902-20261219-19');
  assert.equal(first.paid_paise, 50000);
  assert.equal(second.paid_paise, 0);
});
