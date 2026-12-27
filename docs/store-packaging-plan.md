# Store packaging plan: Apple App Store and Google Play

Status: plan plus a working starting point. Written 26 Dec 2026.

## Where things stand

Done and tested (against stand-ins for the phone's own storage, not on a real phone):
- `app/`: a small Capacitor 9 project that wraps the same single page as the web prototype. It generates the Android and iOS projects, registers the three plugins the app needs, adds the camera permission wording, and builds icons from one image. The generated Android project targets Android API 37, above Google's required 36.
- The app itself now has a native storage layer. In a browser nothing changes. Inside the store app, records go to the phone's native key-value storage, photos are saved as files, and backups go out through the system share sheet.
- Back-button history now skips finished forms, which matters most on Android.
- **Local reminders** (licences, overdue invoices, stock to order, backups), set up under Settings > Reminders. The app works out the list and hands it to the phone, which shows each one itself, even when the app is closed. Tested against a stand-in for the plugin, not on a real phone.

Not done, and not possible from this workspace:
- No build has been run for either platform. Android needs the Android SDK, and iOS needs a Mac with Xcode.
- Nothing has run on a real phone. The first job on a developer machine is a debug build on one real Android phone and one real iPhone (see the checklist at the end).
- No store accounts, listings, privacy policy or final artwork.

## What the stores require (checked 26 Dec 2026)

| | Apple App Store | Google Play |
|---|---|---|
| Account | Apple Developer Program, US$99 a year | Play Console, US$25 once |
| Company account | Needs a D-U-N-S number (free, can take days or weeks) | Needs a D-U-N-S number |
| Build tools | Uploads must be built with Xcode 26 or later (iOS 26 SDK) since 28 April 2026. Capacitor 9 itself needs Xcode 27 or later. **Needs a Mac.** | New apps and updates must target Android 16 (API 36) or higher since 31 August 2026 |
| Extra gate for new accounts | None known | **Personal accounts created after 13 Nov 2023 must run a closed test with at least 12 testers opted in for 14 days in a row** before applying for production |
| Review risk | Guideline 4.2: an app must do more than be a repackaged website | Policy review, plus the Data safety form |
| If the app has accounts | Must let people delete the account inside the app (5.1.1(v)) | Google Play's policy also asks for a way to delete the account (not re-checked today, so confirm the current wording) |
| Selling paid features inside the app | Apple in-app purchase | Google Play Billing |
| Commission | Reported as 15% for small developers (under US$1 million a year) and 30% otherwise | Reported as 15% for small developers. One source says Google moved to a new region-based fee model from 30 June 2026, so check |

Fees and commission rates come from guides that quote the stores, not from the stores' own pages. Confirm them on the Apple and Google sites before you budget.

Capacitor 9 needs Node 24 or later, Xcode 27 or later for iOS, and Android Studio 2026.1.4 or later for Android, with Android SDK 26 as the minimum phone version.

## Why storage had to change

Capacitor's own documentation says browser storage in the app (local storage, and IndexedDB on iOS) must be treated as temporary, because the phone can reclaim it when space runs low. The web prototype used exactly that. For the store app:
- Records now go to Capacitor Preferences (native storage), which avoids the problem.
- Photos are written to real files in the app's data folder, not IndexedDB.
- A backup is written to the cache folder and handed to the system share sheet, so the person can send it to Files, Drive, email or similar.
- Preferences suits small data. A small business's records are small, but if they ever grow large, move to SQLite. The documentation names it as the most widely supported option.

Limits to remember:
- The share sheet cannot tell the app whether the person actually saved the file, so "last backup" means "the share sheet was opened". Say so in the wording if testers misread it.
- Invoice PDFs use the same route as backups: the PDF is written to the cache folder (base64, no encoding) and its file URI is passed to the Share plugin. No permission, FileProvider or Info.plist change is needed for this. Checked 27 Dec 2026: `@capacitor/share` ^9.0.3 and `@capacitor/filesystem` ^9.0.0 are already in `app/package.json`, and Capacitor's Share page says apps can share files from the cache folder by default (only other Android folders need an entry in `android/app/src/main/res/xml/file_paths.xml`). `app/scripts/patch-native.mjs` is unchanged because it only adds camera and photo wording and removes the exact-alarm permission. Do not move PDFs to the Documents folder: that would need extra Android and iOS settings. The Android `file_paths.xml` itself was not inspected, because the Android project is generated on a developer machine (`npx cap add android`) and is not in this repository. Confirm on a real phone (checklist items 18 to 20).
- A share sheet that closes normally does not prove the invoice was delivered, or even that the person pressed send. The app says "shared", never "delivered".
- The phone's own backup (iCloud, Google) may or may not include this data. Check on a device, and do not rely on it. The backup file stays the safety net.

## Reminder defaults I chose (change if you disagree)
- Reminders are **off** until the person turns them on, so the permission request comes when they ask for it, not on first launch.
- The time of day is 9 am, with other choices in Settings.
- Reminder text is **generic by default** ("A licence or certificate is expiring soon"), because names and amounts could show on a locked screen. There is a switch to show them.
- Invoices: a reminder the day after the due date and a week later. Stock: one nudge the next morning. Backup: a week after the last one.

## Decisions I need from you

1. **Company or individual account.** A company account (needs a D-U-N-S number) shows your business name as the seller on both stores, and Google describes the 12-tester, 14-day rule as applying to personal accounts. An individual account is quicker to open, but Google adds that 14-day wait. *Recommendation:* if you have or will have a registered business, use that, and start the D-U-N-S request first because it is the slowest step.
2. **App name and bundle ID.** The bundle ID is a permanent address, such as `au.com.yourbusiness.tidymybiz`. It cannot be changed after publishing. The scaffold uses `com.example.tidymybiz` as a placeholder. Also check that the name "TidyMyBiz" is free on both stores and not already trademarked.
3. **How you charge.** Paid features sold inside the app must go through Apple's and Google's own payment systems. Decide monthly, yearly, free trial, or a one-off "lifetime". A service such as RevenueCat can handle both stores, at a cost.
4. **Accounts and cloud backup in version 1, or not.** Without accounts, the app is simpler to approve (no account deletion, less privacy work). *Recommendation:* launch version 1 with local storage, the backup file and the weekly reminder. Add optional accounts and cloud backup as a Pro feature later.
5. **Privacy policy and support contact.** Both stores need a public privacy policy page and a support email. I can draft the policy once you decide on accounts and analytics.
6. **Whether to ship sample data and the "Prototype" wording.** Store builds for real customers should not show "Prototype for testing" or the sample data buttons. Test builds for owners should keep them. The simplest approach is one flag in the build.

## How to pass Apple's "more than a website" check

A reviewer opens the app on a fresh phone and asks whether it is a real app. Our strongest points, in order:
1. It works fully offline with no website behind it, and keeps its own data on the phone.
2. It uses the camera for receipts and certificates.
3. It saves and restores a backup through the phone's share sheet.
4. **Local reminders** for licences about to expire, overdue invoices, stock to order and backups. Built with Capacitor's local notifications plugin. It also removes the main limit testers hit in the web version: alerts that only show when the app is open.

Write the review notes plainly: what the app is for, how to reach each feature, and that no login is needed.

## Release steps

**Phase 0: accounts (start now, slowest first)**
1. Request a D-U-N-S number if using a company account.
2. Open the Apple Developer account and the Google Play Console account.
3. Choose the bundle ID and name. Register the privacy policy page and a support email.

**Phase 1: first builds on real phones (about one week, needs a developer machine)**
1. Install Node 24, Android Studio, and on a Mac Xcode.
2. In `app/`: `npm install`, `npm run sync`, `npx cap add android`, `npx cap add ios` (Mac), then `npm run assets` and `npm run sync` again.
3. Run on a real Android phone and a real iPhone. Work through the device checklist below.
4. Fix what the phones show. Remove the two lines in `app/.gitignore` that hide `android/` and `ios/`, and commit those folders.

**Phase 2: make it release-ready (two to three weeks)**
1. Final icon and splash artwork, in `app/assets/`.
2. Hide sample data and "Prototype" wording in store builds.
3. Set the version and build numbers. Create the signing keys and keep them safe (losing the Android upload key is painful).
4. Store listing: name, short and long descriptions, category (Business or Finance), screenshots for each required phone size (the store consoles show exact sizes), a Google feature graphic, age rating answers.
5. Complete Apple's privacy labels and Google's Data safety form. If the app collects nothing and sends nothing off the phone, say so. If you later add crash reporting or analytics, update both forms before the update goes out.

**Phase 3: testing channels**
1. Apple: TestFlight, first internal, then external testers.
2. Google: internal testing, then closed testing. For a new personal account, run the 12-tester, 14-day closed test. Use the owners from the tester script.

**Phase 4: submit**
1. Submit to Apple App Review and apply for Google production access.
2. Typical outcome is a request for changes. Budget a couple of rounds.

**Phase 5: after launch**
- Watch crash reports and store reviews weekly. Keep the privacy policy and store forms in step with every change.

Rough timeline from the day accounts are open: 8 to 10 weeks, longer if a D-U-N-S number or the closed-test wait goes slowly. This is an estimate, not a promise.

Rough running costs: US$99 a year (Apple), US$25 once (Google), a Mac or a cloud Mac service for iOS builds, test phones, design for the artwork and screenshots, and the store commission on anything sold in the app.

## Device checklist (first real-phone test)

Check each one on both Android and iPhone, and write down what breaks:
1. App opens, shows the welcome screen, and works with no internet.
2. Add records, close the app fully, reopen: records are still there.
3. Add an expense photo with the camera and with the photo library. Reopen the expense: photo shows.
4. Save a backup: the share sheet opens, and the file really arrives in Files, Drive or email.
5. Delete everything, then restore that file: records and photos return.
6. The Back gesture (Android) steps back one screen, then leaves the app from Today.
7. Top and bottom of the screen are not hidden by the notch, status bar or home bar.
8. The on-screen keyboard does not cover the field being typed in.
9. Date and time pickers work.
10. Large system text does not break layouts.
11. Screen reader (VoiceOver, TalkBack) can use the main flows.
12. Reminders: turn them on (the phone should ask permission), tap "Send me a test reminder", lock the phone, and check it appears in about 10 seconds.
13. Reminders survive the app being closed, and survive restarting the phone.
14. Tapping a reminder opens the right screen (licences, the invoice, the order list, backup).
15. Refuse notification permission: Settings > Reminders should say they are blocked and explain how to allow them.
16. Android: the reminder shows a sensible small icon in the status bar (the project has not set a dedicated notification icon yet), and battery saver does not delay reminders by hours.
17. iPhone: with many licences and invoices, the soonest reminders are the ones that fire (the app schedules at most 60, and tops up whenever it opens).
18. Create an invoice and send it by email: the share sheet opens with a PDF named like `Invoice-1001-Business-Name.pdf` and the message. The PDF opens in the mail app and looks right (title, ABN, amounts, how to pay).
19. Do the same by text message on both phones. Then use "Send again" and "Open or save PDF" and check Save to Files or Drive works. Close the share sheet without choosing anything: the invoice must not be marked as shared. If Android marks it as shared anyway, record that here, change the wording from "shared" to something the app can stand behind, and tell the tester to use Undo.
20. Android: the share sheet shows the PDF, not just the text, and the receiving app (Gmail, Messages, WhatsApp) can read it. If an app cannot read the file, check the FileProvider paths first.

## Risks

- **Apple rejects it as a wrapped website.** Reduce it with local reminders and a clear review note.
- **Records lost.** Fixed in design by native storage, and covered by the backup file. Still prove it on devices.
- **The camera button misbehaves in the Android or iOS web view.** The app uses a standard file input with camera capture. If a phone misbehaves, switch to Capacitor's camera plugin.
- **Screen readers and large text** have not been tested at all.
- **Reminders are timed loosely on Android.** They use ordinary (inexact) timing on purpose, so the app does not need Google's exact-alarm permission, which is restricted to alarm and calendar apps. Expect a reminder to arrive within minutes of 9 am, not on the second. The patch script removes that permission from the manifest.
- **A new personal Google account delays launch by two weeks or more.** Plan the closed test early.
- **Wording that the stores read as financial or tax advice.** Keep the "a guide only" wording on leave, GST and wages.

## Sources

- Google target API requirement: https://developer.android.com/google/play/requirements/target-sdk
- Google closed testing rule for new personal accounts: https://support.google.com/googleplay/android-developer/answer/14151465
- Apple SDK minimum from 28 April 2026: https://developer.apple.com/news/?id=ueeok6yw
- Capacitor environment setup (Node, Xcode, Android Studio): https://capacitorjs.com/docs/getting-started/environment-setup
- Capacitor 9 update guide: https://capacitorjs.com/docs/updating/9-0
- Capacitor storage guide (browser storage is temporary): https://capacitorjs.com/docs/guides/storage
- Capacitor Share plugin (files must be in the cache folder): https://capacitorjs.com/docs/apis/share
- Capacitor Filesystem plugin (Documents folder and storage limits): https://capacitorjs.com/docs/apis/filesystem
- Apple review guidelines 4.2 and 5.1.1(v), fees, D-U-N-S and commission figures: summarised from developer guides and Apple's published guidelines. Confirm on Apple's and Google's own pages before relying on them.
