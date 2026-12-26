# TidyMyBiz store app (Capacitor)

This folder wraps the same single page as the web prototype (`../prototype/index.html`) so it can be built as an Android app for Google Play and an iOS app for the Apple App Store. Read `../docs/store-packaging-plan.md` first for the decisions and the release steps.

**Status:** the project generates cleanly for Android and iOS, and the storage, photo and backup code was tested against stand-ins for the phone's plugins. It has **not** been built or run on a real phone. Do that first.

## What you need

| For | You need |
|---|---|
| Both | Node 24 or later, and this repository |
| Android | Android Studio 2026.1.4 or later, with an Android SDK installed (the project targets API 37, minimum API 26) |
| iOS | A Mac with Xcode 27 or later (Apple requires Xcode 26 or later for uploads, and Capacitor 9 needs 27) |

## First time

```bash
cd app
npm install
npm run build:web          # copies ../prototype/index.html to www/
npx cap add android        # creates the android/ project
npx cap add ios            # creates the ios/ project (on a Mac)
npm run assets             # makes every icon and splash size from assets/icon.png and assets/splash.png
npm run sync               # rebuilds www/, copies it into both projects, adds camera wording
npm run android            # opens Android Studio (or: npm run ios, to open Xcode)
```

Then press Run in Android Studio or Xcode with a real phone plugged in.

## Every time the prototype changes

```bash
npm run sync
```

That copies the latest `prototype/index.html` into the native projects. Nothing else needs to change, because the app is one page.

## What the scripts do

- `scripts/build-web.mjs` copies the prototype page into `www/`.
- `scripts/patch-native.mjs` adds the camera permission to Android and the camera and photo wording to iOS (Apple rejects an app that asks without a plain-English reason). It also removes the exact-alarm permission that the reminders plugin adds, because the app uses ordinary timing and Google restricts that permission. It is safe to run again, and it is part of `npm run sync`.

Reminders use `@capacitor/local-notifications`. The plugin brings its own notification permission and re-registers reminders after the phone restarts. iOS needs no extra wording for local reminders.

## Before you change anything below

- `capacitor.config.json` holds the **app ID** (`com.example.tidymybiz`) and the app name. Change both to your real values **before the first store submission**, because the ID cannot be changed after publishing.
- `assets/icon.png` and `assets/splash.png` are placeholders. Replace them with final artwork and run `npm run assets`.
- `.gitignore` hides the generated `android/` and `ios/` folders. When you are ready to ship, delete those two lines and commit the folders, as Capacitor recommends, so signing settings and version numbers are kept.

## How data is stored in the app

| In a browser (web prototype) | In this app |
|---|---|
| Records in local storage | Records in Capacitor Preferences (native storage) |
| Photos in IndexedDB | Photos as files in the app's data folder |
| Backup is a file download | Backup is written to the cache folder and opened in the system share sheet |

The page chooses automatically: it uses the native route only when it is running inside the Capacitor app.

## First checks on a real phone

See the device checklist in `../docs/store-packaging-plan.md`. The five most important (the fifth is reminders):
1. Add records, close the app completely, reopen: are they still there?
2. Take a receipt photo with the camera, then reopen the expense.
3. Save a backup: does the file really arrive somewhere you can find it?
4. Delete everything, restore the backup: do records and photos come back?
5. Settings > Reminders > Turn on, then send a test reminder and lock the phone.
