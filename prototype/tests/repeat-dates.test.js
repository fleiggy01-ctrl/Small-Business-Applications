// Run: node prototype/tests/repeat-dates.test.js  (any TZ, e.g. TZ=Australia/Perth)
// Pulls the real date helpers out of index.html so the test cannot drift from the app.
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const grab = re => { const m = html.match(re); assert(m, 'not found: ' + re); return m[0]; };
const src = [
  grab(/const iso=d=>.*\n/), grab(/const addDays=.*\n/), grab(/const FREQ=.*\n/),
  grab(/function addPeriod[\s\S]*?\n}\n/),
  grab(/const repNext=.*\n/), grab(/function repDue[\s\S]*?\n}\n/),
].join('\n');
let TODAY = '2026-12-26';
const f = new Function('today', src + '\nreturn{addPeriod,repDue};');
const { addPeriod, repDue } = f(() => TODAY);
const seq = (a, fr, n) => Array.from({ length: n }, (_, k) => addPeriod(a, fr, k));

assert.deepStrictEqual(seq('2026-01-31', 'monthly', 4), ['2026-01-31', '2026-02-28', '2026-03-31', '2026-04-30']);
assert.strictEqual(addPeriod('2024-01-31', 'monthly', 1), '2024-02-29');
assert.strictEqual(addPeriod('2024-02-29', 'yearly', 1), '2025-02-28');
assert.strictEqual(addPeriod('2024-02-29', 'yearly', 4), '2028-02-29');
assert.strictEqual(addPeriod('2026-11-30', 'quarterly', 1), '2027-02-28');
assert.strictEqual(addPeriod('2026-08-31', 'halfyearly', 1), '2027-02-28');
assert.strictEqual(addPeriod('2026-12-26', 'weekly', 1), '2027-01-02');
assert.strictEqual(addPeriod('2026-12-26', 'fortnightly', 2), '2027-01-23');

// Catch-up picks only the latest occurrence due, and respects the end date.
const r = { anchor: '2026-10-01', freq: 'weekly', idx: 0, end: '' };
assert.deepStrictEqual(repDue(r, '2026-10-01'), { k: 0, missed: 0 });
assert.deepStrictEqual(repDue(r, '2026-10-22'), { k: 3, missed: 3 });
assert.strictEqual(repDue({ ...r, idx: 4 }, '2026-10-22'), null);
assert.deepStrictEqual(repDue({ ...r, end: '2026-10-10' }, '2026-12-26'), { k: 1, missed: 1 });
assert.strictEqual(repDue({ anchor: '2027-01-01', freq: 'weekly', idx: 0, end: '' }, TODAY), null);
console.log('repeat date tests passed');
