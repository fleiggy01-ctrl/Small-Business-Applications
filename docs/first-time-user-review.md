# First-time user review of the prototype

Reviewed 26 Dec 2026 against `prototype/index.html` on `main` (after PR #9).
Audience in mind: a small business owner who is not tech-literate, on a phone.

## How this was done, and what it cannot tell you

- Scripted walkthroughs in a Chromium browser at 390 x 844 and 320 x 640, using both sample businesses and a brand-new empty one.
- Automated checks on 21 screens: tap target size, text size, colour contrast, field labels, sideways scrolling.
- Counted taps for common jobs, scanned all screen text for jargon, and scored the help text for reading ease.
- Tried to break things: a phone Back gesture, keyboard use, mistakes, and destructive buttons.

This is not a substitute for watching real owners use it. It was not run on a real phone, with a screen reader, or with large system text. Treat the findings as a to-do list for the next round of changes and for the tester script.

## What already works well (keep it)

- Quick start: 2 taps from opening to the Today screen, 6 taps to send a first invoice.
- Plain language. Help text reads easily (reading-ease scores 61 to 92, where higher is easier). No unexplained acronyms on the main screens.
- Large buttons. Of every button, link and field checked on 21 screens, only the two week arrows are under 44 px (42 x 48).
- Contrast passes on every screen checked, and no text is smaller than 14 px.
- Status never relies on colour alone: the pills say Expired, Low, Overdue and so on.
- Nothing scrolls sideways at 390 px. Error messages sit next to the field and now clear when the person edits it.
- Estimates are labelled as estimates, with "not pay" and "a guide only" where it matters.

## Fix before real people use it

### 1. "Reload sample data" wipes real data with no warning (data loss)
Evidence: after setting up a real business and sending one invoice, More > Reload sample data replaced it instantly with the sample business. No confirmation appeared.
Why it matters: the button sits next to real features on the More screen. One stray tap destroys someone's records.
Fix (small): keep sample data on the welcome screen only. If it must stay on More, hide it for people who have entered real data, or ask for confirmation first.

### 2. The phone Back gesture leaves the app
Evidence: after moving through several screens, the browser history had not grown, so Back goes to the previous website, not the previous screen.
Why it matters: Back is the first thing a phone user reaches for. It will look like the app has crashed.
Fix (small to medium): add each screen to the browser history so Back steps back one screen.

### 3. Data lives only in the browser, with no backup (decision needed)
Evidence: there is no export or backup, no web app manifest and no service worker. "Add to home screen" therefore makes a bookmark, not an installed app, and it does not work offline.
Why it matters: clearing browser data, switching phones or using another browser loses everything. Testers were told the data stays on the device, but real users will not read that.
Fix: for the prototype, a "Save a backup file" and "Restore" pair would cover testing. For the real product this is the reason to have accounts and sync. Either way, tell testers plainly.

### 4. Mistakes cannot be fixed
Evidence:
- An invoice can only be reminded or marked paid. It cannot be edited or deleted.
- A paid invoice shows no actions, so "Mark paid" cannot be undone.
- Expenses and shifts can only be deleted and typed in again. Customers cannot be edited.
Why it matters: first-time users make typos. A wrong amount on a sent invoice has no remedy at all.
Fix (medium): edit and delete for invoices (with a warning once an invoice is sent), "Mark as not paid", and edit on expenses and shifts.

### 5. Business details cannot be changed after setup
Evidence: More shows a "Coming next: Settings, your business details and help" placeholder. The only option is "Start again from the beginning", which deletes everything.
Why it matters: a mistyped ABN, a new payment method, or becoming GST-registered later cannot be fixed. Tax-invoice wording depends on the GST setting.
Fix (small to medium): a Business details screen (name, ABN, GST, how to pay).

### 6. Removing a person deletes more than the warning says
Evidence: the warning says "Removing them also removes their shifts." Removing Dana also deleted her 1 leave record and her 1 certificate (2 shifts, 1 leave, 1 certificate in total).
Fix (small): list everything that will be removed, and ask for a second tap to confirm.

## Should fix soon

### 7. Pop-up sheets do not work with a keyboard or screen reader
Evidence: when a sheet opens, focus stays on the page behind it, Escape does not close it, and Tab moves to buttons behind the sheet. It declares itself a dialog, but behaves like a plain overlay.
Fix (small): move focus into the sheet, trap Tab inside it, close on Escape, and return focus when it closes.

### 8. The More screen is a junk drawer
Evidence: it mixes the "Coming next" placeholder, real features (Stock and suppliers, Licences), a team switch, two sample-data buttons and a red delete-everything button. For staff users, Licences appears both in Team and in More.
Fix (small): put real features first, move the team switch and delete-everything into a "Settings" section, and take sample data out for real users.

### 9. The first screen for a brand-new user is cluttered
Evidence: an empty Today screen has 5 cards. Four money figures read $0.00, "All clear: nobody is overdue" appears before anything exists, and two "Keep track of…" prompts compete with the main button.
Fix (small): for a new user, show only the New invoice button and a short "Get started" checklist (send an invoice, add an expense, add your licences). Show the money and stock cards once there is data.

### 10. Daily stock changes take too many taps
Evidence: using some stock takes 4 taps from the Today card, 5 from More. Confirming a week of timesheets takes 3, adding an expense 3.
Fix (small): quick minus and plus buttons on each stock row for the common case, with the full screen for bigger changes.

### 11. A loss reads oddly
Evidence: with more money out than in, the screen says "You made -$310.91".
Fix (small): "You are down $310.91" when negative, in a calm colour. The same applies to the GST line when you paid more than you charged.

## Worth polishing

- **Jargon that may trip people up:** "Rostered" and "roster" appear 17 times, "Overlap", "Confirm all as rostered", "Timesheets", and "Count" (verb or noun?). Plainer options: "planned", "double-booked", "Check hours", "Stocktake". Test these with owners before changing them.
- **A very long help paragraph:** the leave footnote is 76 words. Show one line with a "More" expander.
- **320 px phones:** on Add a shift and Add leave, the two side-by-side date or time boxes overflow the screen. Stack them below about 340 px.
- **Week arrows:** 42 x 48 px; make them 48 x 48.
- **Toasts vanish after about 2.5 seconds**, and none offers Undo. Add Undo for Mark paid, delete and Mark as ordered.
- **No first-use hints** for the unfamiliar Team ideas (Timesheets "confirm" and Leave balances). One short sentence the first time each opens would help.
- **Dates in forms use the phone's own format.** That is correct, but test on a phone set to Australia.
- **Not checked:** how the screens look with large system text, with a screen reader, and on slow connections.

## Suggested order of work

1. Items 1, 2 and 6, and the placeholder and sample-data clean-up in item 8. All are small, and they remove the risk of data loss and confusion.
2. Items 4 and 5, so mistakes can be fixed and details can change.
3. Item 7, then items 9 to 11.
4. Item 3 needs a decision: a backup file for the prototype now, or accept it for testing and make accounts and sync the real answer.
5. Run the tester script with 5 to 8 owners after step 2, and treat their hesitation points as the next list.

## Questions for the owner

- Should sample data stay on the More screen for testers, or be limited to the welcome screen?
- Is a backup file worthwhile for the prototype, or are testers only trying it for a few days?
- Which of the plainer words above feel right for your owners? A short list of options to test beats guessing.
