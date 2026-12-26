# Review follow-up

Status of the findings in the first-time user review (`docs/first-time-user-review.md`), after the review-fixes work.

| # | Finding | Status |
|---|---|---|
| 1 | Sample data wiped real data | Fixed. Sample tools only show while sample data is loaded. Delete everything is a sheet that offers a backup first. |
| 2 | Phone Back gesture left the app | Fixed. Back steps through screens and closes a pop-up first. |
| 3 | No backup, data only in the browser | Partly. Backup file with photos, restore with preview and undo, weekly reminder, storage persistence request. Accounts, cloud backup and a native database are for the store build (see the product plan). |
| 4 | Mistakes could not be fixed | Fixed. Edit and delete for invoices, customers, expenses, shifts and leave; paid and not paid (with an are-you-sure sheet); Undo for every delete and edit. |
| 5 | Business details could not be changed | Fixed. Settings > Your business (name, ABN with checksum, GST, how to pay). Old invoices keep their original details. |
| 6 | Removing a person deleted more than it said | Fixed. The sheet lists everything that goes, and Undo brings it back. |
| 7 | Pop-up sheets and keyboards | Fixed. Focus moves into the sheet, Tab stays inside, Escape closes. |
| 8 | More screen was a junk drawer | Fixed. Now Settings, in sections. |
| 9 | Cluttered first screen | Fixed. A Get started checklist replaces empty cards. |
| 10 | Stock changes took too many taps | Fixed. Minus and plus on each stock row, with Undo, plus Undo my last change. |
| 11 | A loss read oddly | Fixed. "You are down $X". |
| Polish | Jargon | Partly. "Overlap" is now "Double-booked" and "Count" is "Recount". "Roster" and "rostered" are kept, to test with owners. |
| Polish | Long leave paragraph, 320 px overflow, small arrows, toasts without Undo, first-use hint | Fixed. |
| Not done | Real phones, screen readers, large system text | Still to test. |
