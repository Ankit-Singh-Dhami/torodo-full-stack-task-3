# Task 3: Data Import and Front-Desk Day Sheet

## 1. Result

```text
Khelbaadi register import
register rows 537
report lines 717
IMPORTED 541
DUPLICATE 17
CONFLICT_ONLINE 12
CONFLICT_REGISTER 20
PAST 73
CLOSED 11
CANCELLED 17
BAD_DATE 6
BAD_TIME 7
UNKNOWN_PITCH 5
NEEDS_PHONE 8
imported value ₹6,80,300
paid before import ₹2,32,200
```

The full import was run twice: once with a fresh database and once without `--fresh`. The summary and report counts were unchanged on the second run; existing row-owned slots were recognised rather than inserted again.

## 2. Rows the desks must fix in the sheet

Only row-level parse problems are listed here. A row may produce multiple report lines for a multi-hour booking.

### BAD_DATE
- **VN:** 399
- **RAU:** 381, 522
- **PL:** 386, 501, 517

### BAD_TIME
- **VN:** 367, 476, 519
- **RAU:** 424, 456
- **PL:** 470, 489

### UNKNOWN_PITCH
- **VN:** 383, 425
- **RAU:** 403
- **PL:** 478

### NEEDS_PHONE
- **VN:** 391, 429, 435, 454, 518
- **RAU:** 452, 509
- **PL:** 449

## 3. Customers to call

The following slots were already held by another booking. Contact the register customer to confirm the booking or arrange an alternative. The reference shown is the booking that keeps the slot. No full phone numbers are included.

### VN
- Row 20 — VN-C2-2026-12-25-13 — CONFLICT_REGISTER; slot kept by `RG-0038-20261225-13`; customer: Aditi (office team).
- Row 22 — VN-C1-2026-12-24-19 — CONFLICT_REGISTER; slot kept by `RG-0036-20261224-19`; customer: Jaspreet.
- Row 134 — VN-C2-2026-12-29-22 — CONFLICT_REGISTER; slot kept by `RG-0115-20261229-22`; customer: Manav (regular).
- Row 172 — VN-C1-2027-01-01-21 — CONFLICT_REGISTER; slot kept by `RG-0165-20270101-21`; customer: Varun - 10 players.
- Row 180 — VN-C2-2026-12-15-07 — CONFLICT_ONLINE; slot kept by `KB-8WCUUQ`; customer: Little Champs Academy.
- Row 236 — VN-C1-2026-12-17-17 — CONFLICT_ONLINE; slot kept by `KB-NTTCSJ`; customer: Varun (office team).
- Row 242 — VN-C1-2027-01-10-07 — CONFLICT_REGISTER; slot kept by `RG-0234-20270110-07`; customer: Sameer - 10 players.
- Row 245 — VN-C1-2027-01-01-19 — CONFLICT_REGISTER; slot kept by `RG-0250-20270101-19`; customer: Chirag B'day.
- Row 288 — VN-C2-2026-12-27-17 — CONFLICT_ONLINE; slot kept by `KB-4QDDDW`; customer: Yash.
- Row 292 — VN-C2-2027-01-13-17 — CONFLICT_REGISTER; slot kept by `RG-0277-20270113-17`; customer: Nikhil - 10 players.
- Row 301 — VN-C2-2026-12-15-06 — CONFLICT_REGISTER; slot kept by `RG-0180-20261215-06`; customer: Mehul + friends.
- Row 330 — VN-C2-2027-01-05-17 — CONFLICT_REGISTER; slot kept by `RG-0323-20270105-17`; customer: Rekha.
- Row 339 — VN-C2-2026-12-15-06 — CONFLICT_REGISTER; slot kept by `RG-0180-20261215-06`; customer: Mehul + friends.
- Row 415 — VN-C2-2026-12-22-21 — CONFLICT_ONLINE; slot kept by `KB-DM9AHM`; customer: Imran - 10 players.
- Row 500 — VN-C1-2026-12-28-15 — CONFLICT_REGISTER; slot kept by `RG-0044-20261228-15`; customer: Girls' cricket camp.

### RAU
- Row 216 — RAU-F1-2027-01-13-07 — CONFLICT_REGISTER; slot kept by `RG-0057-20270113-07`; customer: Rau Juniors FC.
- Row 295 — RAU-F1-2026-12-15-17 — CONFLICT_ONLINE; slot kept by `KB-38RM4G`; customer: Ishaan.
- Row 304 — RAU-F1-2026-12-26-17 — CONFLICT_ONLINE; slot kept by `KB-QMTL4J`; customer: Pranav + friends.
- Row 334 — RAU-C1-2026-12-17-06 — CONFLICT_ONLINE; slot kept by `KB-7ESE66`; customer: Veterans' club.
- Row 334 — RAU-C1-2026-12-24-06 — CONFLICT_ONLINE; slot kept by `KB-FC79DP`; customer: Veterans' club.
- Row 349 — RAU-C1-2026-12-27-21 — CONFLICT_ONLINE; slot kept by `KB-97E7XX`; customer: Anjali (regular).
- Row 378 — RAU-C1-2026-12-28-21 — CONFLICT_ONLINE; slot kept by `KB-F4JA79`; customer: Varun.
- Row 384 — RAU-F1-2026-12-23-06 — CONFLICT_REGISTER; slot kept by `RG-0216-20261223-06`; customer: Salman (Sunday group).
- Row 389 — RAU-C1-2026-12-26-20 — CONFLICT_ONLINE; slot kept by `KB-CTNFL6`; customer: Rekha - 10 players.
- Row 408 — RAU-F1-2026-12-18-07 — CONFLICT_REGISTER; slot kept by `RG-0216-20261218-07`; customer: Siddharth + friends.
- Row 418 — RAU-F1-2027-01-08-06 — CONFLICT_REGISTER; slot kept by `RG-0216-20270108-06`; customer: Siddharth.
- Row 427 — RAU-C1-2026-12-17-17 — CONFLICT_ONLINE; slot kept by `KB-YF79LG`; customer: Imran (office team).
- Row 477 — RAU-F1-2027-01-01-21 — CONFLICT_REGISTER; slot kept by `RG-0373-20270101-21`; customer: Friday night league.
- Row 485 — RAU-F1-2027-01-06-06 — CONFLICT_REGISTER; slot kept by `RG-0216-20270106-06`; customer: Deepak (regular).
- Row 506 — RAU-C1-2026-12-30-21 — CONFLICT_REGISTER; slot kept by `RG-0512-20261230-21`; customer: Manav + friends.

### PL
- Row 118 — PL-F1-2026-12-29-07 — CONFLICT_REGISTER; slot kept by `RG-0093-20261229-07`; customer: Vikas family.
- Row 175 — PL-F1-2026-12-30-18 — CONFLICT_REGISTER; slot kept by `RG-0130-20261230-18`; customer: Chirag.

## 4. Three decisions

1. **Rows entered later do not automatically win.** The rules require sorting by `entered_at`, then `row_no`, so the earlier customer keeps a contested slot even if their sheet row number is larger. The importer sorts before processing.
2. **A repeated booking is expanded only onto the listed weekdays, including both the start and till dates.** Its row date does not need to be one of those weekdays, and January dates are generated across the year boundary. Repeating bookings are always imported with zero paid amount because academies pay monthly at the desk.
3. **A booking that cannot be parsed is reported instead of guessed.** Unreadable dates/repeat patterns, times, pitches and phones become the corresponding row-level outcome. For slot conflicts, a same-phone booking is `DUPLICATE`; a different-phone website booking wins as `CONFLICT_ONLINE`; a different-phone register booking is `CONFLICT_REGISTER`.

## 5. One question for the owner

If a register row has a valid repeat pattern but some generated dates are before go-live or fall on a venue-closed day, should the desk receive one consolidated row-level instruction or continue receiving one report line per affected slot? The current implementation follows the specification and emits one slot-level report line for each date/hour.
