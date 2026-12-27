# New-user test 2: final prototype after the code review

Run on 26 Dec 2026 against `prototype/index.html` on branch `code-review-optimise` (after commit b35e118).
Compare with `docs/first-time-user-review.md`, which this round follows up.

## How this was done

- Scripted Chromium (Playwright), a clean browser context for each run, clock set to 26 Dec 2026, time zone Australia/Sydney.
- Widths 390 x 844 and 320 x 640. Persona A (sole trader, "Test Plumbing") was driven mostly at 390 and spot-checked at 320. Persona B (cafe with staff, "Sample data: business with staff") was driven at 320.
- Only on-screen words and buttons were used to find things. Tap counts count taps only, not typing. "From Today" means starting on the Today screen.
- Watched for: hesitation points, confusing wording, dead ends, console errors, page errors, sideways scroll at 320, tap targets under 44 px.

It is still a script, not a person. It cannot show where a real owner pauses. Read the "hesitation" notes as predictions to check with the tester script.

## Verdict

Ready for the 6 to 8 owner test round. There are no blockers and no data-loss paths. Every journey in the table below completed.

The mistake-and-recover story is now sound: Mark paid has Undo and "Mark as not paid", invoices can be edited and deleted (with Undo), shifts can be edited and deleted (with Undo), and backup and restore works end to end, including a preview of what is in the file. Nothing was seen in the browser console, and nothing scrolls sideways at 320 px except one extreme case (issue 5).

The remaining problems are wording, a few tap counts in the tester script, and edge cases with unusual input. The issues most worth fixing before sessions start are 1 to 3.

Counts: 0 blockers, 3 major, 12 minor.

## Journey table

Taps are from the Today screen unless stated. "Script" is the expected-taps figure in `docs/tester-script.md`.

| Journey | Persona, width | Result | Taps | Script | Notes |
|---|---|---|---|---|---|
| Set up business (no GST) | A, 390 | Pass | 3 from welcome | 2 | Just me, No / not sure, Let's go. Business name is the only field that must be typed. |
| Set up with GST and ABN | A, 320 | Pass | 4 from welcome | n/a | Bad ABN gets "An ABN has 11 digits. Leave it blank if you do not have it handy." |
| First invoice, no GST | A, 390 | Pass | 7 from welcome (4 from Today) | 4 | New invoice, Next, Review, Send by text, after setup. Known: confirmed. |
| First invoice, GST included | A, 390 | Pass | 8 from welcome (5 from Today with "Price includes GST" and Save without sending) | 4 | Preview reads "Customer pays $1,980.00 (includes $180.00 GST)". |
| Send a reminder | A, 390 | Pass | 3 from Today (Get paid, the invoice, Send a reminder), then a sheet with Send by text and Not now | 2 (A4) | The sheet closes with the phone Back gesture. |
| Mark paid, then undo | A, 390 | Pass | 1, then 1 for Undo | 1, 1 | Undo works from the toast. "Mark as not paid" also appears on the paid invoice. |
| Edit an invoice price (A7) | A, 390 | Pass | 4 (Get paid, invoice, Edit invoice, Save changes) | 4 | GST mode is kept, total changed to $1,800.00 with $163.64 GST. |
| Delete an invoice, then undo | A, 390 | Pass | 3 plus Undo | n/a | Sheet says to use Edit if only a change is needed. |
| Expense with receipt photo | A, 390 | Pass | 4 (My money, Add an expense, Take a photo, Save expense) | 4 | Photo stored at 1280 x 960 and shown in the expense sheet. Photo was injected into the file input, so the camera itself was not tested. |
| Roster: add Sunday shift (B2) | B, 320 | Pass | 5 (Team, Add a shift on Sunday, Bea, 30 min, Save shift) | 4 | Hours went 90.5 to 96. |
| Roster: edit a shift (B3) | B, 320 | Pass | 4 (Team, the shift, Edit this shift, Save changes) | 3 | Known: confirmed. |
| Timesheets to My money (B4) | B, 320 | Pass | 5 (Team, Timesheets, Confirm all as rostered, Add wages and super, Add to My money) | 4 | Wages $2,413.30 and Super $289.60 appear as separate lines. |
| Leave and balance (B5) | B, 320 | Pass | 4 (Team, Leave, Add leave, Save leave) | 3 | Bea shows 27.32 h left. Known: confirmed. |
| Stock and order message (B6) | B, 320 | Pass | 6 to reach the order message sheet, 7 with Copy | 7 | Today card, 3 x minus, Order list, Copy order message. Known: confirmed. |
| Soonest licence (B7) | B, 320 | Pass | 0 | 0 | Bea's responsible service of alcohol, 10 days, is on Today. |
| Delete a shift, then undo (B8) | B, 320 | Pass | 4 from Today, 3 from Team | 2 | Known: confirmed. |
| Add a licence | A, 390 | Pass | 4 (Add a licence, Add a licence or certificate, White card, Save) plus date | n/a | Empty date gives "Please enter the expiry date, or choose "It does not expire"." |
| Payment link (A9) | A, 390 | Pass | 3 (Settings, Change, Save) plus one tap in the box | 5 | Appears under "How to pay" on the invoice. Typing `pay.example.com/...` without https gets "Start the link with https://". |
| Quick link, Instagram (A11) | A, 390 | Pass | 4 to add (Settings, Add, Instagram, Save), 1 more to open | 6 | Opens instagram.com/testplumbing in a new tab. Today then shows an "Ig Instagram" button. |
| Save a backup (A8) | A, 390 | Pass | 3 | 3 | File name `tidymybiz-backup-2026-12-26.json`. |
| Restore a backup | A, 390 | Pass | 4 (Settings, Back up and restore, Choose a backup file, Replace with this backup) | n/a | Preview shows business name, date, counts and photos. A later invoice was correctly removed. An Undo toast follows. |
| Delete everything | A and B | Pass | 3 | 3 | Sheet text bug: "all 1 records" (issue 8). Lands on the welcome screen. |
| Sample data (just me, with staff) | A and B | Pass | 1 | 1 | Banner "This is sample data" and "Start my own" shown. |

## Mistake and unexpected-input checks

| Check | Result |
|---|---|
| Empty fields | Each wizard step shows a plain message beside the field ("Please say what the invoice is for.", "Please choose who is working.", expiry date message). Nothing is saved. |
| Huge number ($99,999,999,999) | Accepted with no warning. See issue 5. |
| Negative or text in amount | Not retested after the fixed-clock fault below. Earlier input checks stopped at the huge number. |
| HTML and emoji in names and descriptions | `<b>`, `<img onerror>`, `&` and quotes show as plain text everywhere seen (preview, send heading, lists). No alert fired and no script ran. Emoji display as boxes only because the test machine has no emoji font. |
| Phone Back gesture mid-form | Back from a sheet closes the sheet. Back from invoice step 2 jumps to Today and drops the draft, instead of going to step 1 (issue 4). |
| Reload mid-task | Reload in setup returns to the welcome screen. Reload in the invoice wizard returns to Today. Saved data was intact in each case. Typed drafts are lost with no message (issue 9). |
| Bad restore files | A text file gives "That file could not be read. Is it a TidyMyBiz backup?" A JSON file from another app gives "That is not a TidyMyBiz backup file." Neither changed any data. |
| Fake photo (text saved as .jpg) | "Sorry, we could not read that photo. Please try another." The expense still saves without a photo. |
| Console and page errors | None in any run. |
| Horizontal scroll at 320 | None on Today, Get paid, My money, Settings, expense form, backup, licences, add licence, quick links, Team, Timesheets, Leave, Add shift (which overflowed in the first review) and stock. One extreme case: issue 5. |
| Tap targets | Nothing under 44 px found on the 320 sweep, except the Undo button in the toast (75 x 40). |

One test-harness fault is worth recording so it is not mistaken for an app bug. With the clock frozen by `setFixedTime`, a new customer got the same id as an existing one (`'c'+Date.now()`), so the invoice went to the wrong customer. In real use two customers are never created in the same millisecond. The remaining runs used a running clock.

## Known issues from the previous test: confirmed and re-rated

| Known issue | Status | Re-rated |
|---|---|---|
| Quick links screen says "More screen" but there is no More tab | Confirmed (line 914 of `prototype/index.html`). Links are on Settings and Today. | Minor. The person is already on the right path, but the word will make a tester stop and look for a tab. |
| Tap counts in `docs/tester-script.md` off by one: B3 4, B5 4, B6 6, B8 3, non-GST first invoice 7 from welcome | All confirmed. | Minor. |
| Tester script points to the GitHub Pages URL | Still true in `docs/tester-script.md`, `docs/tester-handout.md` and `README.md`. | Minor, but check that page serves this build before sessions. |
| No restore option on the welcome screen | Confirmed. The only path is: set up a dummy business, then Settings, Back up and restore. | Minor for this round, major for the real product (phone replaced or app reinstalled is exactly when people have a backup). |
| Delete-everything sheet says "all 1 records" | Confirmed. The text uses `all ${n} records` with no singular form. | Minor. |

## Prioritised issues

No blockers.

### Major

**1. The "sent" screen claims a text or email went out (Send screen)**
- Where: after Send by text or Send by email, heading "Invoice #1001 texted to Sam Lee". The only sign that nothing was sent is a grey banner at the bottom, "Prototype: nothing was actually sent."
- What: a new owner who reads the heading will believe Sam has the bill. In this browser build the owner must copy the message and send it themselves. A tester can miss this.
- Suggested fix: in the browser build, say "Message ready for Sam Lee. Copy it and send it from your phone's messages." and put the Copy message button first. Keep "texted" for the native build once it really opens the messages app.

**2. Tester script and handout are out of step with the app (docs)**
- Where: `docs/tester-script.md` expected-taps column and the URL; `docs/tester-handout.md`; `README.md`.
- What: besides the known counts, A9 is 3 (script 5), A11 is 4 (script 6), B2 is 5 (script 4), B4 is 5 (script 4). B6 sample milk is "8 each", not "bottles". If facilitators use the counts to judge "too many taps" they will misjudge.
- Suggested fix: update the table with this document's counts, state the URL that serves this build, and add a "Restore" task for the welcome-screen path.

**3. Wages and super are saved as "actual" with one tap (Timesheets, Wages and super)**
- Where: Team, Timesheets, Add wages and super to My money.
- What: both boxes arrive already filled with the estimate (wages $2,413.30, super $289.60) and Add to My money saves them. The heading says "Enter what you actually paid" and a "Use the estimate" button exists, but the boxes are not empty, so the button looks pointless and the owner may record an estimate as real pay. The note also leaves out overtime and penalty rates, so the real figure is usually higher.
- Suggested fix: leave the boxes empty with the estimate as grey placeholder text, so "Use the estimate" is the deliberate choice. Or keep the prefill and rename the button to "Add the estimate as paid".

### Minor

**4. Phone Back inside the invoice wizard skips a step (New invoice)**
- Where: invoice step 2. The on-screen "‹ Back" goes to step 1. The phone Back gesture leaves the wizard for Today and drops what was typed.
- Suggested fix: push a history entry for each wizard step, or confirm before discarding a typed draft.

**5. No upper limit on amounts, and big amounts are clipped at 320 px (New invoice)**
- Where: amount box. `99999999999` was accepted and the preview's amount column ran off the right edge of a 320 px screen (the page did not scroll, so digits were cut off). A realistic amount was not affected.
- Suggested fix: reject amounts over a sensible cap (for example $1,000,000) with a plain message, and let the invoice table wrap.

**6. Any text is accepted as a customer's mobile or email (New invoice, step 1)**
- Where: "bob" went through. Send by text would then have no usable number.
- Suggested fix: check for a number (8 or more digits) or an `@` and say "That does not look like a mobile number or email." Not tested: what Send by text does with a bad contact.

**7. Backup preview shows the wrong day before 11 am Sydney time (Restore)**
- Where: "Saved on 25 Dec 2026" for a backup made at 10 am on 26 Dec; the file name says 2026-12-26. The saved date is stored in UTC and read back as the UTC day. Not introduced by Phase 1.
- Suggested fix: store the local date as well and show that.

**8. "all 1 records" (Delete everything sheet)**
- Where: `This removes all ${n} records`. Suggested fix: "This removes 1 record" or "all N records" with a singular form.

**9. Typed drafts disappear on reload (Setup, New invoice)**
- Where: reload in setup goes to the welcome screen. Reload in the wizard goes to Today. No message either way. Saved data is safe.
- Suggested fix: acceptable for the prototype. For the real app, keep the invoice draft.

**10. Quick links text says "More screen" (Quick links)**
- Where: "tap them from the More screen to jump straight there." Suggested fix: "from Settings or Today".

**11. Leave form shows numbers before any dates are chosen (Add leave)**
- Where: opening Add leave for Bea shows "0 weekdays · 4.8 h", "Annual leave balance afterwards: 32.12 h" (lower than her 36.92 h today) and "Bea is rostered for 1 shift in this time", all with blank dates.
- Suggested fix: hide the summary lines until both dates are set.

**12. No restore on the welcome screen (Welcome)**
- Where: welcome has only Just me, I have staff and the two sample buttons. Suggested fix: add "I have a backup file" under "Just looking around?".

**13. The four "Add leave" buttons have no person in their names (Leave)**
- Where: each reads only "Add leave" to a screen reader. The roster's Add buttons do name the day ("Add a shift on Sunday"). Suggested fix: add `aria-label="Add leave for Bea"` and so on.

**14. Toast Undo button is 40 px high (all screens with a toast)**
- Suggested fix: raise to 44 px.

**15. Wages screen is wordy (Timesheets, Wages and super)**
- Where: "ordinary earnings", "reach each fund within 7 business days after each payday" and "leave loading" in about 150 words. Suggested fix: one line, "This is a guide. Check it against your payroll", with the rest behind "More".

## What worked well

- Plain error messages next to the field, and the same wording style throughout.
- Undo on Mark paid, invoice delete, shift delete, leave save, restore and expense save.
- The Get started checklist on a new Today screen: three items, ticks as each is done, and it disappears when finished.
- Backup and restore: the preview shows what will be replaced before anything changes, and bad files are refused.
- Business details can now be changed, including payment details, and old invoices keep the details they were made with.
- Money and team figures read as estimates ("An estimate: hours times the hourly rate you entered. It is not pay.").
- 320 px no longer overflows on Add shift or Add leave.

## What was not tested

- A real phone, the phone's camera and photo picker, the native Capacitor build (`?native=1`), reminders and notifications, and the Share sheet (`navigator.share`).
- Screen reader, keyboard-only use, large system text, slow or offline use, and Safari or Firefox. Only Chromium was used.
- Persona A at 390 for the staff-only screens, and Persona B at 390. Persona B was run at 320 only, and Persona A on the later screens mostly at 390.
- Today cards "Has Riverside Primary School paid?" (Yes, mark paid and Not yet), Send reminder and Mark paid on the attention card, the Customers screen and customer edit, the People screen (add, edit, remove a person and its warning), wage-rate setup, licence owner and reminder-time options, stock add item, Got more and Mark as ordered, suppliers, Copy this week to next week, Share summary for payroll, Add hours not on the roster, and last-month view.
- What Send by text or Send by email does outside a desktop browser.
- Negative or non-numeric amounts, very long names in lists, a full browser storage, and two browser tabs open at once.
- The tester script word check and ease ratings. Only real owners can give those.
