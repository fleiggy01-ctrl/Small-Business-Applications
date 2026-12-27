# TidyMyBiz clickable prototype

Single file: `index.html`. No build step, no server, no accounts. Open it in any modern browser (phone or PC).
Data is stored only in that browser (localStorage). The app never sends anything itself. It builds the invoice PDF and the message, then hands them to your phone's share sheet (or, on a computer, downloads the PDF and opens your email app), and you press send.

## What it demonstrates
1. First launch: "Just me" or "I have staff", then business name, ABN (optional), GST yes/no, how to get paid.
2. Today screen: money owed, money in this month, GST to set aside, and what needs attention.
3. New invoice in 3 steps (who, what for, check and send; sending shares a PDF of the invoice). "Tax invoice" wording only when GST-registered.
4. Friendly reminder for overdue invoices, mark as paid, Get paid list.
5. "I have staff" users get a **Team** tab (the Rostering pack): add people with an hourly rate, build a weekly roster, see hours and estimated wage cost per week and per person, spot overlapping shifts, handle overnight shifts and unpaid breaks, and copy a week to the next. The Today screen shows who is working today.
7. Timesheets (Team > Timesheets): after the day arrives, confirm each shift as rostered or enter the hours really worked, add hours that were not on the roster, and share a plain-text summary for payroll. Estimated cost only.
8. Leave (Team > Leave): each person is Full time, Part time or Casual with usual weekly hours and a start date. The app works out their annual leave and sick or carer's leave balances from that, so nothing is typed in by hand. Book leave, see the balance after booked leave, and get warnings when a shift is rostered on a leave day or the balance would go negative. An optional "Adjust balances" section corrects a balance or sets 5 weeks of annual leave for some shift workers. People can be edited.
9. Licences and certificates (Today card, Settings, and Team > Licences for staff users): track insurance, trade licences, vehicle registration, food safety, first aid, RSA, working with children checks, white cards and more, for the business or for each person. Each has an expiry date (or none), a "show it on Today" window, an optional number and an optional photo. Items are grouped as Expired, Due soon and Valid, and the ones that need attention appear on Today.
10. Wages and super into expenses (Team > Timesheets > Add wages and super to My money): turns a week's confirmed hours into a "Wages" expense in My money, with a separate "Super" line. Both boxes start empty, with the estimate shown in grey, so the owner has to choose: type what was actually paid, or tap "Use the estimate" and "Use 12% of wages". Super can be left blank. Each has its own date. Recording the same week again updates the entries (never duplicates), and blank super removes only the super line. Neither carries GST.
11. Stock and suppliers (Today card, and Settings > Stock and suppliers): add items with how many you have, the level to order at and a usual order amount. Tap Used some, Got more or Count to keep the number right, with a short history. Items show Low, Out or OK, and an Order list groups what to order by supplier, with a ready-to-send order message and Mark all as ordered. Receiving stock clears the ordered mark, and entering a cost adds a Supplies expense to My money and updates the cost of one. Suppliers have tap-to-call or email links. Stock on hand is valued from the costs entered.
12. Receipt photos: take a photo or choose one when adding an expense. Photos are shrunk and kept on the device only, and shown when you open the expense.
6. My money: money in (from paid invoices), money out (expenses you add), what you made after GST, and how much to set aside for GST. Month toggle, add and delete expenses.
13. Getting paid (Settings > Your business > How you get paid): add a payment link (Stripe, Square, PayPal or similar, https only), PayID and bank details. They show under "How to pay" on invoices and in the message the app writes when you send an invoice or a reminder, with the invoice number as the payment reference. After you choose text or email, the app says the invoice is ready to send and shows that message so you can copy or share it. A reminder works the same way: the button copies the message.
14. "Has it been paid?" card on Today: three days after you send an invoice (or on the due date if that comes first) the app asks "Has Dev paid invoice #1003?" with "Yes, mark paid" and "Not yet" (asks again in 3 days). Only invoices you chose to send by text or email in the app get the card, never "Save without sending" or older records. The phone app can also send a notification for it (Settings > Reminders > Overdue invoices).
15. Quick links (Settings > Quick links, shown at the top of Settings and as a small row on Today once one is added): add Facebook, Instagram, X, TikTok, LinkedIn, YouTube, Google Business Profile, your website and up to 3 other links. Type a username like @mycafe (the app builds the web address) or paste the whole link. Only links starting with https:// are accepted, and anything with spaces or another kind of link is refused with a plain message. Each added link becomes a big button that opens the page (the phone opens the matching app if it is installed). Edit or remove a link from Settings > Quick links; removing and editing show Undo. An optional switch, off by default, adds a "Find us online" list to invoice messages.
16. PDF invoices (Invoice screen and the last step of New invoice): the app builds a real PDF of each invoice on the device, with no library and no upload. Choosing "By email" or "By text message" at the end of New invoice saves the invoice and opens the share sheet with the PDF attached and the message written. On the invoice screen, "Send again" does the same for a customer who cannot find it, and "Open or save PDF" lets you view the PDF or save it to Files or Drive. Each time an invoice is shared again, the invoice lists the date and method under "Sent again", and an entry can be removed (with Undo). The reminder sheet can also send the PDF with the reminder. "Save without sending" still keeps the invoice without sharing anything. If the share sheet is closed without choosing anything, the invoice stays saved and is not marked as sent.
17. Customer's ABN or address (tax invoices only): a GST-registered business sees an optional "Customer's ABN or address" box when creating or editing an invoice. It is shown on the invoice and the PDF under "Bill to", and remembered for that customer next time. For a tax invoice of $1,000 or more with the box empty, the check screen shows a note, because tax invoices of that size should identify the buyer. The note does not stop you sending.

## Try it
- "Sample data: just me" loads a sole trader with overdue invoices. "Sample data: business with staff" loads a business with four people, a week of shifts (including an overnight shift and one deliberate overlap) and invoices.
- Settings > "I have staff" turns the Team tab on or off.
- Settings > "Delete everything and start again" clears everything (it offers to save a backup first). Sample data tools only appear while sample data is loaded.

## Reminders
Settings > Reminders lists what the phone app will remind you about: licences and certificates (before they expire and on the day), overdue invoices (the day after they are due and a week later), stock to order, and backups. You choose the time of day and whether reminders show names and amounts. "Coming up" lists the next ten. Reminders are only sent by the store app, because a web page cannot wake itself up. In a browser the screen shows what would be sent. The phone keeps at most the soonest 60, and the list is re-planned whenever records change or the app opens.

"Not yet" asks again in three calendar days, even if the invoice becomes overdue. An overdue check appears in the invoice’s existing row under "Needs your attention" until you answer it. If the check and an overdue alert fall on the same day for the same invoice, the phone sends just the check. Alerts on other dates stay in place. Marking the invoice paid cancels its pending reminders.

Run `node --test prototype/tests/payment-reminders.js` from the repository root with Node 24. The tests use a simulated phone notification queue and require no packages.

## What payment links do and do not do
- Part 1 only: the app puts your own payment link and bank details on the invoice and in the message. The customer pays through your provider, not through the app.
- The app does not know when you have been paid. You tell it, by answering the Today card or tapping Mark paid. Automatic paid detection is not built (it would need Stripe Connect and a server).
- The app does not hold or move any money.

## What PDF invoices do and do not do
- The PDF is built in `index.html` (a plain PDF 1.4 file with the built-in Helvetica font, one or more A4 pages). Nothing is uploaded and there are no accounts.
- On the phone app the PDF is written to the cache folder and passed to the share sheet. In a browser that can share files, the browser share sheet opens. On a computer, or any browser that cannot share files, the PDF downloads and, for "By email", the email app opens with the message in it. You must attach the downloaded PDF yourself. If the browser's share sheet fails for any reason other than you closing it, nothing is recorded and the app says the invoice could not be shared.
- A share sheet that closes normally does not prove the customer got anything. Apps cannot see that. The invoice is marked "shared", never "delivered", and the screen says to check with the customer if unsure.
- On the computer fallback, the app does not count the invoice as sent. The screen says "PDF saved, not sent yet" and shows an "I sent it" button. The invoice is marked sent (or the resend or reminder is noted) only when you tap that button, because the app cannot tell whether you attached the PDF or pressed send. After you tap it the screen says "marked as sent" (not "shared"), and for an invoice that was already sent the pending screen says "not sent again yet". The pending state is kept in memory only, so leaving the screen or reloading the page drops the button; the invoice stays unchanged and "Send the PDF" can be used again.
- `prototype/tests/sent-rules.js` is a Playwright script (an async `(page)` function, for example for `browser_run_code_unsafe`) that checks these sent and not-sent rules. It returns `failures`, which must be empty.
- On the phone app, closing the share sheet records nothing where the phone reports it. Android may report a closed sheet the same as a finished one, so it is a device check (see the store packaging plan). If it does, use Undo or remove the entry.
- The customer's ABN or address typed on a new invoice is remembered for that customer. Clearing the box on a later invoice forgets it.
- Closing the share sheet with no choice, or a sharing error, records nothing, and the invoice stays saved to send later.
- Characters outside the PDF's basic Western alphabet (emoji, some non-Latin scripts) print as `?` in the PDF. The on-screen invoice is unchanged.
- Hosted invoice links (a web page the customer can open) are not built. The `invoiceLink(i)` function returns an empty string for now. When a hosted link exists it will return the address and every message will include it.
- Tax invoice fields are designed to follow the ATO rules; check with your accountant. They follow section 29-70 of the GST Act 1999 and the ATO "Tax invoices" page (see `docs/product-plan.md`).

## What quick links do and do not do
- A quick link only opens the address you saved. Nothing opens by itself, and the app does not log in to, post to, or read anything from these accounts.
- Links are saved in your records, so they are in backups and come back on restore. Old backups without links still restore.
- The platform list is the `SOCIAL` object near the top of the script, so adding a platform is one line.

## Settings, saving data and fixing mistakes
- **Settings tab** (replaces More): Quick links, Your business (name, ABN, GST status, how to pay), Back up and restore, the "I have staff" switch, Stock and suppliers, Licences and certificates, and Delete everything.
- **Business details** can be changed any time. Invoices already made keep the details they were made with. The ABN is checked with the official checksum to catch typos (a second tap keeps an unusual number).
- **Back up and restore**: Save a backup writes one file (JSON) that includes every record and photo. On a phone it opens the share sheet so the file can go to email, Files or cloud storage. Restore shows what is in the file before replacing anything, refuses files that are not TidyMyBiz backups, and can be undone. Today shows a reminder when no backup has been saved for a week.
- **Undo**: every delete, edit, "mark paid" and bulk action shows an Undo button for 8 seconds. Photos are only deleted after that window.
- **Editing**: invoices (amount, customer, dates, GST), customers, expenses (with photos), shifts, leave, licences, stock items, suppliers and people can all be edited. A paid invoice can be marked not paid after an "Are you sure?" sheet.
- **Back button**: the phone's Back gesture steps back one screen, and closes a pop-up sheet first. Pop-up sheets close with Escape and keep keyboard focus inside.
- **First run**: a new user sees a short "Get started" checklist instead of empty money cards.

## Design notes
- Everything Australia-specific (GST rate, ABN, invoice title) is in the `REGION` object at the top of the script.
- Money is handled in whole cents. Icons are inline SVG (emoji fail on some devices).
- The roster shows hours and an estimate only. It does not calculate pay (no award rates, overtime, leave loading or super).
- Receipt photos live in this browser only. They do not sync, and clearing browser data removes them.
- Leave rules used (National Employment Standards, checked against Fair Work Commission material): full and part time staff build up 4 weeks of paid annual leave and 10 days of paid personal/carer's leave a year, in proportion to ordinary hours (38 h a week is full time); casuals build up neither. Build-up is counted by calendar weeks from the start date, so it is an estimate. It does not handle public holidays, unpaid leave, awards that give more, or leave loading. Leave hours for a day are the weekly hours divided by 5, which is wrong for people who work fewer, longer days (edit the hours when booking).
- Licences only show on screen. The prototype cannot send alerts when closed; real reminders need notifications in the app. Dates are what the user types in. The app does not know renewal periods for any licence.
- The wages estimate is hours times hourly rate only. It leaves out overtime, penalty rates and leave loading, so the screen asks for the real payroll figure. Super is suggested at 12% of the wages entered (the ATO's current guarantee rate). Super is really worked out on ordinary/qualifying earnings, so the suggestion is a guide. From 1 July 2026 super must reach the fund within 7 business days after each payday (ATO, Payday Super). The app does not pay super or calculate it per person.
- Not yet built: accounts, sync, hosted invoice links, sending without the share sheet (the app cannot send for you), accessibility audit.
- GST rules and tax-invoice wording are from general knowledge. Check with the ATO before release.
