// Run from the repository root with node --test prototype/tests/payment-reminders.js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const html = readFileSync(join(__dirname, '../index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const invoice = { no: 42, cust: 'c1', issued: '2026-10-01', sentOn: '2026-10-01',
  due: '2026-10-03', amt: 5000, mode: 'none', reminders: [] };

// Run the actual app, including boot, save, Today and the Capacitor adapter.
// Clock values are local so a snooze across daylight saving still lands at 9 am.
async function app(invoices = [invoice]) {
  let now = new Date('2026-10-01T08:00:00');
  class Clock extends Date {
    constructor(...args) { super(...(args.length ? args : [now.getTime()])); }
    static now() { return now.getTime(); }
  }
  let data = JSON.stringify({ customers: [{ id: 'c1', name: 'Sam' }], invoices,
    reminders: { on: true, lic: false, stock: false, backup: false, hour: 9 } });
  const pending = [], cancelled = [];
  const plugin = {
    checkPermissions: async () => ({ display: 'granted' }),
    getPending: async () => ({ notifications: pending.slice() }),
    async cancel({ notifications }) {
      for (const { id } of notifications) {
        cancelled.push(id);
        const index = pending.findIndex(r => r.id === id);
        if (index >= 0) pending.splice(index, 1);
      }
    },
    async schedule({ notifications }) { pending.push(...notifications); },
    addListener() {}
  };
  const elements = { app: {}, toast: { style: {} } };
  const env = vm.createContext({
    Date: Clock, Capacitor: { isNativePlatform: () => true, Plugins: { LocalNotifications: plugin } },
    localStorage: { getItem: () => data, setItem: (_, value) => { data = value; } },
    document: { addEventListener() {}, getElementById: id => elements[id], querySelector: () => null },
    addEventListener() {}, scrollTo() {}, setTimeout: fn => fn, clearTimeout() {}
  });
  env.window = env;
  await vm.runInContext(script, env); // final expression is boot()
  const run = code => vm.runInContext(code, env);
  return {
    run, pending, cancelled, plugin, elements,
    at(time) { now = new Date(time); run('render()'); },
    due: () => run('nudgeDue(S.invoices[0])'),
    plan: () => Array.from(run("buildReminders().map(r => r.key + '@' + iso(r.at))")),
    sync: () => run('remReconcile()')
  };
}

for (const [days, first] of [[0, 1], [1, 2], [2, 3], [3, 4], [14, 4]]) {
  test('first check for a ' + days + '-day payment window', async () => {
    const day = n => '2026-10-' + String(n).padStart(2, '0');
    const a = await app([{ ...invoice, due: day(1 + days) }]);
    assert.deepEqual(a.plan().filter(k => k.startsWith('inv-n-')), ['inv-n-42@' + day(first)]);
    assert.equal(a.due(), first === 1);
    a.at(day(first) + 'T09:00:00');
    assert.equal(a.due(), true);
    assert.equal(a.plan().some(k => k.startsWith('inv-n-')), false, 'never replay a past slot');
    a.at(day(2 + days) + 'T08:00:00');
    assert.equal(a.due(), false, 'ordinary checks finish at the due date');
  });
}

test('Not yet on the due date returns three calendar days later, and can be repeated', async () => {
  const a = await app();
  a.at('2026-10-03T10:00:00');
  assert.equal(a.due(), true);
  a.run('A.notyet({id:42})');
  assert.equal(a.due(), false);
  assert.ok(a.plan().includes('inv-n-42@2026-10-06'));
  assert.match(a.elements.toast.innerHTML, /3 days/);
  a.at('2026-10-05T23:59:00');
  assert.equal(a.due(), false);
  a.at('2026-10-06T08:00:00');
  assert.equal(a.due(), true);
  assert.match(a.elements.app.innerHTML, /Has Sam paid invoice #42/);
  assert.equal(a.elements.app.innerHTML.match(/data-a="paid" data-id="42"/g).length, 1);
  assert.match(a.elements.app.innerHTML, /data-a="notyet"/);
  assert.match(a.elements.app.innerHTML, /data-a="remind"/);
  a.run('A.notyet({id:42})');
  assert.equal(a.due(), false);
  assert.ok(a.plan().includes('inv-n-42@2026-10-09'));
  a.at('2026-10-10T12:00:00');
  assert.equal(a.due(), true, 'opening a day late still shows the check');
  assert.deepEqual(a.plan(), []);
});

for (const date of ['2026-10-04', '2026-10-10']) {
  test('one push per invoice when a snooze coincides with overdue on ' + date, async () => {
    const a = await app([{ ...invoice, nudgeSnooze: date }, { ...invoice, no: 43, sentOn: undefined }]);
    const slot = a.plan().filter(k => k.endsWith('@' + date));
    assert.equal(slot.length, 2);
    assert.ok(slot.includes('inv-n-42@' + date));
    assert.ok(slot.some(k => k.endsWith('-43@' + date)));
    assert.equal(a.plan().some(k => k.startsWith('inv-n-43')), false);
    await a.sync();
    const ids = a.pending.map(n => n.id);
    assert.equal(new Set(ids).size, ids.length);
    await a.sync();
    assert.deepEqual(a.pending.map(n => n.id), ids);
  });
}

test('mark paid cancels pending checks and overdue alerts, preserving another invoice', async () => {
  const a = await app([{ ...invoice, nudgeSnooze: '2026-10-06' }, { ...invoice, no: 43 }]);
  await a.sync();
  const own = a.pending.filter(n => n.extra.route.id === 42);
  const other = a.pending.filter(n => n.extra.route.id === 43);
  assert.deepEqual(own.map(n => n.schedule.at.getDate()), [4, 6, 10]);
  assert.ok(own.every(n => n.schedule.at.getHours() === 9));
  assert.ok(other.length);
  a.run('A.paid({id:42})');
  await new Promise(resolve => setImmediate(resolve)); // payment itself must trigger cancellation
  assert.ok(own.every(n => a.cancelled.includes(n.id)));
  assert.deepEqual(a.pending, other);
  a.at('2026-10-06T08:00:00');
  assert.equal(a.due(), false);
  assert.equal(a.plan().some(k => k.includes('-42@')), false);
  a.run('A.undo()');
  assert.equal(a.due(), true, 'Undo restores the original snooze');
});

test('an in-flight schedule cannot restore a reminder after payment', async () => {
  const a = await app();
  const started = Promise.withResolvers(), release = Promise.withResolvers();
  const schedule = a.plugin.schedule;
  a.plugin.schedule = async batch => {
    started.resolve();
    await release.promise;
    await schedule(batch);
  };
  const first = a.sync();
  await started.promise;
  a.run('A.paid({id:42})');
  const second = a.sync(); // simulate a simultaneous foreground refresh
  await new Promise(resolve => setImmediate(resolve));
  release.resolve();
  await Promise.all([first, second]);
  assert.deepEqual(a.pending, []);
});

test('a snooze before the due date can cross it without changing separate overdue dates', async () => {
  const a = await app([{ ...invoice, due: '2026-10-05' }]);
  a.at('2026-10-04T08:00:00');
  assert.equal(a.due(), true);
  a.run('A.notyet({id:42})');
  assert.deepEqual(a.plan(), ['inv-1-42@2026-10-06', 'inv-n-42@2026-10-07', 'inv-7-42@2026-10-12']);
  a.at('2026-10-06T12:00:00');
  assert.equal(a.due(), false);
  a.at('2026-10-07T12:00:00');
  assert.equal(a.due(), true);
  assert.deepEqual(a.plan(), ['inv-7-42@2026-10-12']);
});

test('failed cancellation does not stack notifications and the next refresh recovers', async () => {
  const a = await app();
  await a.sync();
  const ids = a.pending.map(n => n.id);
  assert.equal(ids.length, 3);
  const cancel = a.plugin.cancel;
  a.plugin.cancel = async () => { throw new Error('unavailable'); };
  await a.sync();
  assert.deepEqual(a.pending.map(n => n.id), ids);
  a.plugin.cancel = cancel;
  await a.run('A.remoff()');
  assert.deepEqual(a.pending, []);
});

test('revoked permission still allows stale reminders to be cancelled', async () => {
  const a = await app();
  await a.sync();
  assert.ok(a.pending.length);
  a.plugin.checkPermissions = async () => ({ display: 'denied' });
  a.run('A.paid({id:42})');
  await a.sync();
  assert.deepEqual(a.pending, []);
});
