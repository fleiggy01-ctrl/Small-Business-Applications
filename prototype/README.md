# EasyBiz clickable prototype

Single file: `index.html`. No build step, no server, no accounts. Open it in any modern browser (phone or PC).
Data is stored only in that browser (localStorage). Nothing is ever really sent.

## What it demonstrates
1. First launch: "Just me" or "I have staff", then business name, ABN (optional), GST yes/no, how to get paid.
2. Today screen: money owed, money in this month, GST to set aside, and what needs attention.
3. New invoice in 3 steps (who, what for, check and send). "Tax invoice" wording only when GST-registered.
4. Friendly reminder for overdue invoices, mark as paid, Get paid list.
5. "I have staff" users see a preview of the Cafe pack on Today.
6. My money: money in (from paid invoices), money out (expenses you add), what you made after GST, and how much to set aside for GST. Month toggle, add and delete expenses.

## Try it
- "Try it with sample data" loads a demo business with overdue invoices.
- More > "Start again from the beginning" clears everything.

## Design notes
- Everything Australia-specific (GST rate, ABN, invoice title) is in the `REGION` object at the top of the script.
- Money is handled in whole cents. Icons are inline SVG (emoji fail on some devices).
- Not yet built: team, stock, accounts, sync, real sending, PDF, accessibility audit.
- GST rules and tax-invoice wording are from general knowledge. Check with the ATO before release.
