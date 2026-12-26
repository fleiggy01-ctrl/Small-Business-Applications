// Copies the prototype page into www/, which is what Capacitor packages into the app.
// The prototype is a single file, so there is nothing to bundle.
import { mkdirSync, copyFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const from = resolve(here, '../../prototype/index.html');
const to = resolve(here, '../www/index.html');

mkdirSync(dirname(to), { recursive: true });
copyFileSync(from, to);
console.log(`Copied prototype/index.html to app/www/index.html (${Math.round(statSync(to).size / 1024)} KB)`);
