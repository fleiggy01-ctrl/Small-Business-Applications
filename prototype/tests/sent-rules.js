// Sent / not-sent rules for PDF invoices. Run with Playwright MCP browser_run_code_unsafe (body is an async (page) function)
// or adapt to any Playwright runner. Returns { R, failures }; failures must be empty.
async (page) => {
  const REPO = 'file:///projects/sandbox/Small-Business-Applications/prototype/index.html';
  const MOCK = () => {
    if (window.__calls) return;
    window.__calls = { mail: [], dl: [] };
    document.addEventListener('click', ev => {
      const a = ev.target.closest && ev.target.closest('a'); if (!a) return;
      if (/^mailto:/.test(a.href)) { ev.preventDefault(); window.__calls.mail.push(a.href); }
      else if (a.download) { ev.preventDefault(); window.__calls.dl.push(a.download); }
    }, true);
  };
  await page.addInitScript(MOCK);
  const errs = []; page.on('pageerror', e => errs.push('PE ' + e)); page.on('console', m => { if (m.type() === 'error') errs.push('CE ' + m.text()) });
  await page.clock.setFixedTime(new Date('2026-12-26T12:00:00'));
  const txt = async () => (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  const inv = (no, f) => page.evaluate(([n, f]) => { const i = S.invoices.find(x => x.no === n); return new Function('i', 'return ' + f)(i) }, [no, f]);
  const R = {};
  const start = async (contact) => {
    await page.goto(REPO); await page.evaluate(() => localStorage.clear()); await page.goto(REPO);
    await page.getByText('Just me', { exact: true }).click();
    await page.fill('#f-name', 'Test Biz'); await page.getByRole('button', { name: "Let's go" }).click();
    await page.getByRole('button', { name: /New invoice/ }).first().click();
    await page.fill('#n-name', 'Cust A'); await page.fill('#n-con', contact); await page.locator('[data-a=wnext]').click();
    await page.fill('#w-desc', 'Job'); await page.fill('#w-amt', '100'); await page.locator('[data-a=wnext]').click();
  };
  // 1 desktop text fallback
  await start('0400000000');
  await page.locator('[data-a=send][data-m=text]').click(); await page.waitForTimeout(200);
  let t = await txt();
  R.textFb = { sentOn: await inv(1001, 'i.sentOn||""'), head: /PDF saved, not sent yet/.test(t), noShared: !/shared with/.test(t), btn: await page.locator('[data-a=marksent]').count(), dl: await page.evaluate(() => window.__calls.dl.length), mail: await page.evaluate(() => window.__calls.mail.length) };
  await page.locator('[data-a=marksent]').click(); await page.waitForTimeout(100);
  t = await txt();
  R.textFbAfter = { sentOn: !!(await inv(1001, 'i.sentOn')), sent: await inv(1001, 'i.sent.length'), shared: /sent by text message|shared with/.test(t), btn: await page.locator('[data-a=marksent]').count() };
  // resend fallback from invoice view then leave without confirming
  await page.evaluate(() => go('inv', { id: 1001 }));
  R.invLabel = await page.locator('[data-a=again]').first().innerText();
  await page.locator('[data-a=again]').first().click(); await page.getByRole('button', { name: 'By email' }).click(); await page.waitForTimeout(200);
  R.resendFb = { view: await page.evaluate(() => R.view), sent: await inv(1001, 'i.sent.length'), mail: await page.evaluate(() => window.__calls.mail.length), btn: await page.locator('[data-a=marksent]').count() };
  await page.evaluate(() => go('today')); await page.evaluate(() => go('sent', { id: 1001, how: 'again' }));
  R.staleBtn = await page.locator('[data-a=marksent]').count();
  // resend fallback on an already-sent invoice says "not sent again yet"
  await page.evaluate(() => go('inv', { id: 1001 }));
  await page.locator('[data-a=again]').first().click(); await page.getByRole('button', { name: 'By email' }).click(); await page.waitForTimeout(200);
  t = await txt();
  R.againHead = { again: /not sent again yet/.test(t), notFirst: !/not sent yet/.test(t) };
  await page.locator('[data-a=marksent]').click(); await page.waitForTimeout(100);
  t = await txt();
  R.manualAfter = { sentLen: await inv(1001, 'i.sent.length'), marked: /marked as sent to Cust A/.test(t), noShareSheet: !/share sheet/.test(t), noShared: !/shared with/.test(t) };
  await page.locator('[data-a=marksent]').count().then(n => { R.doubleTap = n });
  // 2 non-abort share error
  await start('a@b.example');
  await page.evaluate(() => { navigator.canShare = () => true; navigator.share = async () => { const e = new Error('x'); e.name = 'NotAllowedError'; throw e } });
  await page.locator('[data-a=send][data-m=email]').click(); await page.waitForTimeout(200);
  R.notAllowed = { sentOn: await inv(1001, 'i.sentOn||""'), dl: await page.evaluate(() => window.__calls.dl.length), toast: /could not be shared/.test(await txt()) };
  // 3 invoicePdf throws
  await page.evaluate(() => { window.invoicePdf = () => { throw new Error('boom') } });
  await page.evaluate(() => go('inv', { id: 1001 }));
  R.unsentLabel = await page.locator('[data-a=again]').first().innerText();
  await page.locator('[data-a=again]').first().click(); await page.getByRole('button', { name: 'By email' }).click(); await page.waitForTimeout(200);
  R.pdfThrow = { sentOn: await inv(1001, 'i.sentOn||""'), msg: /could not be shared/.test(await txt()), modalText: null };
  // 4 share ok
  await start('a@b.example');
  await page.evaluate(() => { navigator.canShare = () => true; navigator.share = async () => { } });
  await page.locator('[data-a=send][data-m=email]').click(); await page.waitForTimeout(200);
  R.ok = { sentOn: !!(await inv(1001, 'i.sentOn')), head: /shared with Cust A/.test(await txt()), lead: /share sheet/.test(await txt()) };
  // 5 buyer ABN remember and clear
  await page.evaluate(() => { S.profile.gst = true; S.profile.abn = '51 824 753 556'; save(); D = { step: 3, cust: S.customers[0].id, desc: 'J', amt: '100', mode: 'add', days: 14, buyer: '51 824 753 556' }; go('wiz') });
  await page.locator('[data-a=send][data-m=copy], [data-a=send]').first().click().catch(() => { });
  R.abnSaved = await page.evaluate(() => S.customers[0].abn);
  await page.evaluate(() => { D = { step: 3, cust: S.customers[0].id, desc: 'J', amt: '100', mode: 'add', days: 14, buyer: '' }; go('wiz') });
  await page.locator('[data-a=send]').first().click().catch(() => { });
  R.abnCleared = await page.evaluate(() => S.customers[0].abn);
  R.errs = errs;
  const F = [], chk = (c, m) => { if (!c) F.push(m) };
  chk(R.textFb.sentOn === '' && R.textFb.head && R.textFb.noShared && R.textFb.btn === 1 && R.textFb.dl >= 1, 'text fallback pending');
  chk(R.textFbAfter.sentOn && R.textFbAfter.btn === 0, 'I sent it records and clears button');
  chk(R.resendFb.sent === 0 && R.resendFb.btn === 1, 'resend fallback not recorded until tap');
  chk(R.staleBtn === 0, 'stale pending button gone after leaving');
  chk(R.againHead.again && R.againHead.notFirst, 'already-sent fallback says not sent again yet');
  chk(R.manualAfter.sentLen === 1 && R.manualAfter.marked && R.manualAfter.noShareSheet && R.manualAfter.noShared, 'manual confirm wording');
  chk(R.doubleTap === 0, 'no second I sent it button');
  chk(R.notAllowed.sentOn === '' && R.notAllowed.toast, 'non-abort share error not recorded');
  chk(R.pdfThrow.sentOn === '' && R.pdfThrow.msg, 'throwing invoicePdf not recorded');
  chk(R.ok.sentOn && R.ok.head && R.ok.lead, 'resolved share recorded with share sheet wording');
  chk(R.abnSaved === '51 824 753 556' && !R.abnCleared, 'buyer ABN saved then cleared');
  chk(errs.length === 0, 'console errors: ' + errs.join('|'));
  return { R, failures: F };
}
