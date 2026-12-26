// Adds the permission wording the camera needs, after "cap add" has created the native projects.
// Safe to run again: it changes nothing that is already there. Skips a platform that has not been added.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Android: the receipt and certificate photo buttons use the camera.
const manifest = resolve(root, 'android/app/src/main/AndroidManifest.xml');
if (existsSync(manifest)) {
  let xml = readFileSync(manifest, 'utf8');
  const add = [];
  if (!xml.includes('android.permission.CAMERA')) add.push('    <uses-permission android:name="android.permission.CAMERA" />');
  if (!xml.includes('android.hardware.camera')) add.push('    <uses-feature android:name="android.hardware.camera" android:required="false" />');
  // Reminders only need ordinary timing. The reminders plugin asks for the exact-alarm permission, which Google
  // restricts to alarm and calendar apps, so take it out. The app also asks for inexact timing explicitly.
  if (!xml.includes('xmlns:tools=')) {
    xml = xml.replace('<manifest ', '<manifest xmlns:tools="http://schemas.android.com/tools" ');
    add.push('__tools__');
  }
  if (!xml.includes('SCHEDULE_EXACT_ALARM')) add.push('    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" tools:node="remove" />');
  const lines = add.filter((x) => x !== '__tools__');
  if (add.length) {
    if (lines.length) xml = xml.replace(/<\/manifest>/, lines.join('\n') + '\n</manifest>');
    writeFileSync(manifest, xml);
    console.log('Android: manifest updated (camera permission, exact alarms removed)');
  } else console.log('Android: manifest already up to date');
} else console.log('Android: project not found (run "npx cap add android")');

// iOS: Apple rejects an app that asks for the camera or photos without a plain-English reason.
const plist = resolve(root, 'ios/App/App/Info.plist');
if (existsSync(plist)) {
  let xml = readFileSync(plist, 'utf8');
  const keys = {
    NSCameraUsageDescription: 'TidyMyBiz uses the camera so you can take a photo of a receipt or certificate and keep it with your records.',
    NSPhotoLibraryUsageDescription: 'TidyMyBiz lets you choose a photo of a receipt or certificate from your photos to keep with your records.',
  };
  let changed = false;
  for (const [k, v] of Object.entries(keys)) {
    if (!xml.includes(`<key>${k}</key>`)) {
      xml = xml.replace(/<\/dict>\s*<\/plist>/, `\t<key>${k}</key>\n\t<string>${v}</string>\n</dict>\n</plist>`);
      changed = true;
    }
  }
  if (changed) { writeFileSync(plist, xml); console.log('iOS: added camera and photo wording'); }
  else console.log('iOS: camera and photo wording already present');
} else console.log('iOS: project not found (run "npx cap add ios" on a Mac)');
