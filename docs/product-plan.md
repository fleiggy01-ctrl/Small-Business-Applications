# Product plan: TidyMyBiz

Status: draft for validation. Market: Australia first, international later if it succeeds.

## Goal
A simple small-business app for people who are not tech-literate. It does the everyday jobs quickly, on phone and PC. The existing spreadsheets are the baseline of what it must be able to do, not a design to copy.

## Users
- Sole trader chasing invoices.
- Any small business with a few staff (a cafe, a shop, a trades crew, a clinic).

## Principles
- Organise by job, not by tool ("Get paid", not "outstanding invoice tracker").
- The app does the work: defaults, calculations, mistake-spotting, reminders.
- Plain language only. One obvious next step per screen. Large text and buttons. Phone first.
- Easy undo. Friendly inline prompts instead of status codes.

## Structure (about seven areas)
Get paid; My money; Customers and sales; My team; Stock and suppliers; Equipment and paperwork; Jobs and procedures. Home is a "Today" screen showing what needs attention.

## Free and paid
- Free: the everyday jobs of a sole trader (invoices and who owes me, income and expenses, customers, to-dos, pricing questions).
- Pro: sync across devices, automatic reminders, branded invoices, cash outlook, GST and BAS preparation.
- Rostering pack (paid, per site or per seat): weekly roster, hours and estimated wage cost, timesheets (confirm or correct hours, share a summary for payroll) and leave (balances worked out from Full time, Part time or Casual, usual hours and start date; booking; roster clashes), then certificates and licences. Stock and equipment maintenance can follow as separate packs.
- Payment links (built in the prototype): the owner pastes their own Stripe, Square or PayPal link plus PayID and bank details, and the app adds them to invoices and messages. Automatic "paid" detection (Stripe Connect and a backend with webhooks) is a later paid feature. Until then the app asks the owner "Has it been paid?" a few days after sending.
- PDF invoices (built in the prototype): each invoice becomes a PDF made on the device and handed to the phone's share sheet for email or text, with "Send again" and an "Open or save PDF" button. Nothing is uploaded and there are no accounts. A share that completes does not prove delivery, so the app says "shared". On a computer the app downloads the PDF and opens the email app, but does not count the invoice as sent. The person taps "I sent it" once they have attached the PDF and sent it, because the app cannot know.
- Repeat invoices (built in the prototype): save an invoice as a repeat and the app makes the next one ready when it is opened, for the owner to review and send. It never sends by itself and, if dates were missed, makes only the latest one. True automatic sending needs a server and accounts (a scheduler that can run when the app is closed), so it is a later paid-pack candidate, with the same privacy and opt-in points as the hosted invoice link.
- Hosted invoice link (later, paid): a web page the customer can open, with a pay button. It needs a server, so it brings accounts or at least signed links, storage of customers' names and amounts on our side, a privacy policy, Australian data storage, deletion on request and an uptime promise. That cuts against "no accounts, data stays on your device", so it must be opt-in per invoice and clearly explained. The prototype leaves a hook for it: `invoiceLink(i)` returns an empty string today, and invoice and reminder messages already include a "View your invoice" line when it returns an address.
- Stripe or Square auto-paid (later, paid): with a hosted link, a Stripe Connect or Square integration plus a server receiving webhooks could mark an invoice paid by itself. Until then the app asks "Has it been paid?".
- Before submitting to the Apple App Store and Google Play, re-confirm their current in-app purchase and payment rules for client payments (taking customers to an outside payment page for the owner's own goods and services is generally treated differently from selling digital features, but check the current wording).
- Rule: gate extra jobs and conveniences, never access to the user's own data. Pricing figures are hypotheses to test.

## Build order
1. Validate with the existing spreadsheet buyers (waitlist) and the clickable prototype with 5 to 8 owners.
2. Sole-trader core, free tier, local storage only.
3. Accounts, sync, reminders, payments (Pro).
4. Rostering pack. Show hours and estimated cost only. Do not calculate pay (awards, overtime, super and STP are legally risky). The name is deliberately not tied to one industry.

## Saving and protecting data
Records live on the device. For the prototype the safety net is a backup file (with photos), a restore that previews before replacing, an 8-second Undo on every change, and a weekly reminder to back up. For the Apple App Store and Google Play version:
- Saving a file from a webview needs native plugins (for example Capacitor Filesystem and Share), because the browser download trick used in the prototype is not reliable inside iOS and Android webviews.
- Ask the system to keep the app's storage (done in the prototype with navigator.storage.persist) and move records to a native database (SQLite) before release, since browser-style storage can be cleared when the phone is short of space.
- Plan optional accounts with encrypted cloud backup and sync across devices as a Pro feature. If accounts are offered, the stores require an in-app way to delete the account and its data, a privacy policy, and accurate data-collection disclosures (Apple's privacy labels, Google Play's Data safety form). Check each store's current rules before submitting.

See `docs/store-packaging-plan.md` for the verified requirements, the decisions needed, the release steps and the device checklist. The storage layer described there is already in the app, and `app/` holds the starting project.
- Paid features sold inside the app go through Apple's and Google's in-app purchase systems, which take a share of each sale. Check current rates and rules.

## Wages in My money
A week's confirmed hours can be recorded in My money as a Wages expense, so "You made" reflects staff costs, with super as its own line (suggested at 12%, the current super guarantee rate, and editable). The owner enters the amounts actually paid; the app only suggests the hours-times-rate estimate and 12% of wages, and does not pay or calculate super per person. Recording a week twice updates the same entries.

## Stock and suppliers
For anyone who keeps things on hand (a cafe's milk and cups, a tradie's fittings). The owner says what they have, taps Used some or Got more, and the app shows what is low and builds an order list by supplier, with a message ready to send. Receiving stock can add the cost to My money as a Supplies expense. Counts are only as good as the taps, so a Count action fixes drift after a stocktake. Not yet: barcode scanning, recipes or usage forecasts, purchase orders, and approved-supplier reviews (the spreadsheet's supplier register had review dates; testers have not asked for them).

## Licences and certificates
One tracker for the business (insurance, trade licence, vehicle registration, food business registration) and for each person (food safety, first aid, RSA, working with children check, white card). Useful to sole traders as well as teams, so it sits outside the Rostering pack. A reasonable free-tier limit is a handful of items, with more items and photos in Pro. Local reminders are built, so decide whether licence reminders (a safety matter) stay free while the rest are Pro. The app records dates the owner types in and does not assert renewal periods.

## Architecture notes
- One TypeScript codebase. Web app first, wrapped for the app stores early (non-technical users search the stores).
- Local-first storage, optional sync. No-password sign-in (email link or SMS code). Automatic backup.
- A region pack holds all country-specific rules (tax name and rate, invoice rules, currency, dates). Australia is the first pack. All on-screen text lives in language files.
- Port the spreadsheet logic into a tested rules library. Use the spreadsheets' worked examples as regression tests.

## Australia-specific points (verify with ATO and Fair Work before building)
- Tax invoices: "Tax invoice" wording, ABN, date, description, GST amount or a statement that the total includes GST. Only GST-registered businesses issue tax invoices.
- ATO tax invoice checklist outcome: the invoice and PDF are designed to follow the ATO rules; check with your accountant. They show the words "Tax invoice", the seller's identity and ABN, the date of issue, a description of what was sold, the price and the GST (or a statement that the total includes GST). For a tax invoice of $1,000 or more, the buyer's identity or ABN is also needed, so the app has an optional "Customer's ABN or address" box on GST invoices, remembers it for that customer, and shows a note (without blocking) when a $1,000 or more tax invoice has it empty. The Act (section 29-70) sets the rule for tax invoices and leaves the exact details, including the $1,000 buyer rule, to the GST regulations made under it, which were not re-read for this plan. Sources: section 29-70 of the A New Tax System (Goods and Services Tax) Act 1999 on [legislation.gov.au](https://www.legislation.gov.au/C2004A00446/latest/text), and the ATO "Tax invoices" page, https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/tax-invoices. The ATO page returned an HTTP 403 error from the build environment, so it could not be re-checked and none of its wording is quoted here. Read the page and the Act section again before release, and have an accountant review the layout.
- Show a running "set aside for GST" figure. Preparation only, not lodgement.
- Staff records are personal information (Privacy Act). Plan encryption, Australian storage and a privacy policy before the Rostering pack.
- Competitors: Xero, MYOB, QuickBooks, Hnry (invoicing); Deputy, Tanda, Employment Hero and POS systems (staff). Win on simplicity and price.

## Decide success or failure before launch
Measures: waitlist sign-ups, activation (first invoice within 24 hours), week-4 retention, free-to-paid conversion, support requests per 100 users. Set thresholds in advance.

## Risks
- Support load conflicts with a low-maintenance launch plan.
- Employee data brings privacy duties.
- Crowded market.
