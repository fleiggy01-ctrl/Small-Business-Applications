# Tester script: TidyMyBiz prototype

For the person running a session. Each session is one owner, about 30 minutes, one facilitator.
The tester opens the prototype from a link you give them: **[the link your facilitator gives you]**. Put the real link here before the session, and check that it opens the current build.

The aim is not to show the app off. It is to watch where a real owner hesitates, so we can fix those places. Staying quiet is the most useful thing you can do.

Files that go with this guide:
- `docs/tester-handout.md`: send this to the tester beforehand.
- `docs/tester-results-template.csv`: one row per tester per task.

## Who to recruit

- 6 to 8 owners. Aim for half sole traders and half owners with a few staff.
- Include at least two people who say they are "not good with computers".
- People who do their own books or rosters today, not people who already use accounting software all day.
- Do not use friends who have already seen the app.

## Before you start

- Use a phone, ideally the tester's own, with the link open in the browser. A laptop works if that is how they would use it.
- Ask the tester to use pretend names. No real customers, staff or numbers go into the app.
- Have a receipt or any small piece of paper ready for the photo task.
- Ask permission before recording the screen or audio. Keep notes under a tester number (T1, T2…), not a name.
- Check the link opens and shows "Welcome to TidyMyBiz" on a clean browser. If you see someone else's data, open Settings and choose "Delete everything and start again".
- Choose a track for the tester: **Track A, sole trader** or **Track B, business with staff**. Some testers can do both if time allows (add 12 minutes).

## What to tell the tester (read aloud)

> Thanks for helping. We are testing the app, not you. Nothing you do can be wrong. If something is confusing, that is the app's fault, and it is exactly what we want to find out.
>
> I will give you a few small jobs, one at a time, like things you might do in your business. Please say out loud what you are looking at and what you are thinking. I will not be able to help much, because I need to see what happens when I am not there.
>
> The app does not send anything itself: no texts, emails or payments. When you choose to send an invoice, it makes a PDF and opens your phone's share sheet, and you pick the app and press send. Please use pretend names, and do not send to a real person. You can stop any time.

Then ask, before starting:
1. What do you do, and how big is the business?
2. How do you keep track of invoices, expenses (and staff, if any) today?
3. What phone do you use, and how often do you use apps for work?

## How to run each task

1. Read the scenario aloud (or paste it into the chat). Do not use the app's own words for buttons.
2. Say "Go ahead whenever you are ready." Start timing at the first tap.
3. Stay quiet. Note where the finger hovers, where they go back, and what they say.
4. If they are stuck for about 60 seconds, or ask for help, give the next hint in the ladder, and record which one:
   - **Hint 1:** a nudge about where to look ("Have a look at the tabs along the bottom.")
   - **Hint 2:** name the screen ("Try the Get paid tab.")
   - **Hint 3:** show them, and mark the task "failed".
5. Stop timing when they say they are done or you see the success check.
6. Ask: "On a scale of 1 to 7, how easy was that? 1 is very hard, 7 is very easy." Write it down. Then ask "What made you say that?"

If a tester finishes in a way you did not expect but reaches the right result, that is a pass. Note the route, because it may be better than ours.

## Track A: sole trader (about 25 minutes)

Start at the welcome screen on a fresh browser.

| ID | What you read aloud | Success check | Expected taps | Aim for |
|---|---|---|---|---|
| A1 | "Imagine you are a plumber with a small business called **Test Plumbing**. Open the app and get it ready for you to use." | Reaches the Today screen showing "Test Plumbing". | 2 (3 if they also answer the GST question) | 1 min |
| A2 | "You fixed a leaking tap for **Sam Lee**, mobile 0412 345 678. The price is **$180 plus GST**. Send Sam the bill." | An invoice exists for Sam Lee with a total of **$198.00**, and the screen says the invoice is shared (or, on a computer, "PDF saved, not sent yet" with an "I sent it" button, because the app cannot send from a computer). | 4 | 2 min |
| A3 | "Today you bought **$45** of pipe fittings and you have the receipt. Make sure it is counted in your records, and keep a picture of the receipt." | An expense of $45.00 with a photo attached. | 4 | 2 min |

**Before the next task:** reset the app for the tester. Open Settings, tap "Delete everything and start again", then "Delete everything", then on the welcome screen tap "Sample data: just me". Say: "I am loading some pretend records, so imagine it is a few weeks later."

| ID | What you read aloud | Success check | Expected taps | Aim for |
|---|---|---|---|---|
| A4 | "**Dev Patel** is late paying his bill. Send him a friendly nudge." | The reminder message for Dev Patel is copied and the confirmation shows (the app does not send it). | 2 | 1 min |
| A5 | "**Mia's Bakery** has just paid the **$660 oven repair**. Record that." | The $660 oven repair invoice shows as paid. | 1 | 1 min |
| A6 | "Oops. Mia has not actually paid yet, you tapped the wrong thing. Put it back how it was." | The oven repair invoice is unpaid again. Using the Undo button is a pass (1 tap). Going through the invoice is also a pass (4 taps, with an "Are you sure?" sheet). | 1 or 4 | 1 min |
| A7 | "You charged **Northside Strata** the wrong price. The job should have been **$1,800 including GST**, not $1,980. Fix the bill." | Northside's invoice shows a total of **$1,800.00** with GST included. | 4 | 2 min |
| A8 | "You would hate to lose all these records if you dropped your phone in the sea. Do something so you will not lose them." | A backup file is saved. | 3 | 2 min |
| A9 | "You want customers to be able to pay you online. Your payment link is **https://pay.example.com/testplumbing**. Add it, then check it shows on an invoice." | The link is saved and appears under "How to pay" on an invoice. | 3 (plus a tap into the link box) | 2 min |
| A10 | "The app has a card asking about a customer's bill. Answer it: **Northside Strata has paid**." | The Northside Strata invoice shows as paid. Using Undo afterwards is fine. | 1 | 30 s |
| A11 | "You want a quick way to get to your Instagram page, which is **@testplumbing**. Add it, then tap it to go there." | An Instagram button shows at the top of Settings, and tapping it opens instagram.com/testplumbing in a new tab. | 4 to add, 1 more to open it | 2 min |
| A12 | "**Northside Strata** needs a bill for **$1,250 plus GST** for strata repairs. Their ABN is **51 824 753 556**. Send it to them by email." | A tax invoice for a total of **$1,375.00** with the ABN under Bill to, and the share sheet opens with the PDF (on a computer, the PDF downloads and the email app opens). | 4 (plus typing the ABN) | 3 min |
| A13 | "Northside says they cannot find that email. Get the bill to them again." | The invoice shows a "Sent again" line with today's date. | 4 | 1 min |
| A14 | "You want a PDF copy of that bill for your own files. Save it." | The PDF opens, or the share sheet offers Save to Files or Drive. | 3 | 1 min |
| A15 | "**Mia's Bakery** pays you **$320 plus GST** every month for cleaning. Set that up so the bill is ready each month, then pretend it is next month: change your phone date, or ask me to, and open the app. Skip this month's one, then stop the repeat." | A repeat invoice exists (monthly), a "ready to send" card shows on Today once the date arrives, nothing is sent until the tester taps Send, Skip this one removes it, and Stop repeating removes the repeat but keeps past invoices. | about 12 | 4 min |

## Track B: business with staff (about 22 minutes)

Start at the welcome screen on a fresh browser. Tap "Sample data: business with staff" for them, and say: "This is a pretend café called Harbour Street Cafe."

| ID | What you read aloud | Success check | Expected taps | Aim for |
|---|---|---|---|---|
| B1 | "You have just opened the app. Who is working today, and roughly how many hours and how much in wages is planned this week?" | They say who is working today and read out the week's hours and wage estimate (**about 90 hours and about $2,556**). | 0 | 30 s |
| B2 | "**Bea** has agreed to work this **Sunday, 7 am to 1 pm**, with a **30-minute unpaid break**. Put her on." | A Sunday shift for Bea, 07:00 to 13:00, 30 min break. | 5 | 2 min |
| B3 | "**Ali's** Monday shift should really finish at **3 pm**, not 2:30. Fix it." | Ali's Monday shift ends at 3:00 pm. | 4 | 90 s |
| B4 | "It is the end of the week. Make sure the hours people worked are right, and get the wages and super into your money records." | Wages and Super lines both show in My money. The wages and super boxes start empty, so the tester has to type an amount or tap "Use the estimate" and "Use 12% of wages". | 7 | 2 min |
| B5 | "**Bea** wants **Monday and Tuesday next week** off. Book it, and tell me how much holiday leave she has left after that." | Leave booked for Bea, 2 weekdays. They read out about **27 hours** left. | 5 | 2 min |
| B6 | "You used **3 of the milk** (the app counts it as "each"). Record that. Then find out what you need to order and get a message ready to send to the supplier." | Milk is down by 3 (to 5), and the order message for Dairy Fresh is on screen. | 6 to the message, 7 with Copy | 2 min |
| B7 | "Which licence or certificate will run out **soonest**, apart from ones that have already run out?" | They find **Bea's responsible service of alcohol** (about 10 days left). | 0 | 30 s |
| B8 | "Please delete **Chen's** shift on Sunday. Oh no, that was a mistake. Get it back." | The shift is back. Using Undo is the intended route. | 4 (3 if you count from the Team screen) | 45 s |

Optional stretch for staff owners (B5b): "**Dana** also wants Monday and Tuesday off next week. What do you notice?" The app should warn that she has used more leave than she has built up. Note whether they spot it and what they make of it.
| B9 | "You want customers to be able to pay you online. Your payment link is **https://pay.example.com/harbourstreet**. Add it, then check it shows on an invoice." | The link is saved and appears under "How to pay" on an invoice. | 3 (plus a tap into the link box) | 2 min |
| B10 | "The app has a card asking about a customer's bill. Answer it: **Riverside Primary School has not paid yet**." | The card goes away and the invoice is still unpaid. | 1 | 30 s |

## What to watch for

These are the places we expect trouble. Do not mention them. Write down what actually happens.

| Task | Watch for |
|---|---|
| A1 | Do they understand "Just me" and "I have staff"? Hesitation on "Are you registered for GST?" or the ABN box. Do they try to fill in everything? |
| A2 | Do they find the New invoice button at once? Do they understand "Add GST on top" and "Price includes GST"? Do they check the preview before choosing how to send? Do they understand the next screen says the message is ready, and that they have to copy it and send it themselves? |
| A3 | How do they find expenses (My money tab)? Do they understand the category buttons? Which way do they add the photo? Do they think the photo is optional? |
| A4 | Do they notice the Needs your attention card, or go looking in Get paid? Do they understand the message was copied, not sent? |
| A5 / A6 | Which invoice do they open? Do they notice the Undo button after A5? Do they find "Mark as not paid"? How do they react to the "Are you sure?" sheet? |
| A7 | Do they find Edit on the invoice screen? Do they change the GST choice, not just the amount? |
| A8 | Do they find Settings? Do they open "Back up and restore"? Do they understand where the file goes? |
| B1 | Do they find the numbers on Today without tapping? Do they understand "estimated wages"? |
| B2 | Do they find the "Add" button next to Sunday? Is the time entry clear on a phone (AM or PM)? |
| B3 | Do they tap the shift to edit it, or try to delete and re-add? |
| B4 | Do they know what "Timesheets" means? Do they understand "Confirm all as rostered"? Do they notice the empty wages box and know what to do with it? Do they notice the super line? |
| B5 | Do they find Leave under Team? Is the date picker easy? Do they notice the balance preview? |
| B6 | Do they find Stock (Today card or Settings)? Do they use the minus buttons or the full screen? How do they find the order list? |
| B7 | Do they look at Today or go to Team and Licences? |
| B8 | Do they notice Undo, or do they try to re-enter the shift? |
| A11 | Do they find Quick links at the top of Settings? Do they type the @name or look for a link to paste? Do they understand the button now sits on Settings and Today? Do they look for a "More" tab? (There is none.) |
| A12 | Do they notice the box for the customer's ABN or address and understand it is optional? Do they understand that the share sheet only opens the PDF in an email or text app, and that they still press send there? On a computer, do they realise they must attach the downloaded PDF? Do they think the app emailed it for them? |
| A13 | Do they find Send again on the invoice? Do they understand that the app cannot tell whether the customer received it? |
| A14 | Do they find Open or save PDF? Do they know where the file went? |
| A9 / B9 | Do they find "How you get paid" inside Your business? Do they understand what to paste in the link box? Do they notice the invoice now says how to pay? |
| A10 / B10 | Do they understand the card without help? Do they tap "Not yet" and trust that it will ask again later? |

## Word check (3 minutes)

At the end, show these words one at a time (on cards or in the chat) and ask "What do you think this means?" Do not correct them. Write down their answers.

- "Set aside for GST"
- "Roster"
- "Timesheets"
- "Double-booked"
- "Recount"
- "Valid" (on a licence)
- "Ordered" (on a stock item)
- "You are down $310"

## Closing questions

1. In your own words, what is this app for?
2. What was the most confusing moment?
3. Was there anything you expected to find and could not?
4. How do you do these jobs today, and what does it cost you (money or time)?
5. How would you feel keeping your real records in it? What would worry you most? (Listen for losing data and getting tax or pay wrong.)
6. What would make you switch from what you use now? What would stop you?
7. Is there anything you would take out because it is too much?

Do not ask about price in this session. People guess badly. Note anything they volunteer.

Thank them. Tell them: "The pretend data stays only on this phone. If you like, open Settings and delete it now."

## After each session (10 minutes)

1. Fill in one row per task in `tester-results-template.csv` straight away, while you still remember.
2. Write the top three moments of hesitation and any quote that sums them up.
3. Do not fix anything between testers 1 and 2 unless it blocks the session. Fix after every 3 testers, so you do not chase one person's quirk.

## How to read the results

Use these as starting rules. Change them after the first two sessions if they feel wrong.

| What you see | What it means |
|---|---|
| 2 or more of 6 testers cannot finish a task without a hint | Fix it before anything else. |
| Exactly 1 of 6 needs a hint | Watch it. Look at whether the same hesitation turns up elsewhere. |
| Average ease below 5 (of 7) on a task, even if everyone finishes | Redesign the wording or the layout. |
| Time more than double the "aim for" time for most testers | The path is too long or unclear. |
| 3 or more testers misread the same word in the word check | Change the word. |
| 3 or more testers say they would worry about losing data | Raise the priority of backup and cloud sync. |

Also keep a running list of "things they expected that are not there". Rank them by how many testers mention them.

## Known limits to tell testers if they ask

- The app does not send, charge or pay anything. It makes the invoice PDF and the message and opens your share sheet (or, on a computer, downloads the PDF and opens your email app). You press send yourself. A share that finishes does not prove the customer got it, and on a computer the app does not count the invoice as sent until you tap "I sent it".
- Repeat invoices are made ready when the app is opened. The app never sends them by itself, and if several dates were missed only the latest one is made.
- Reminders (Settings > Reminders) only work in the phone app, not in a web browser. In the browser the screen shows what would be sent.
- Records stay on the tester's own phone. Clearing the browser, or a week of not using it on some iPhones, can remove them.
- Sample data is dated around today, so some dates will look the same as the day you test.
- This is not the store version. The final app will be installed from the App Store or Google Play.

## Notes on the tap counts and times

The "expected taps" were counted on 26 Dec 2026 by walking through each task on the current prototype, and every task could be completed. Taps are counted from the Today screen after the app is set up or sample data is loaded (A1 and the setup part of A2 count from the welcome screen). Typing is not counted. Choosing from a list or picking a date by typing is not counted, but tapping a button is. The "aim for" times are my estimates (about twice an expert's time). After the first two sessions, replace them with what real owners actually take.
