# Code review: ways to optimise `prototype/index.html`

Scope: `prototype/index.html` (the whole app, one file, no build step) and `app/scripts/*.mjs`. Reviewed on branch `code-review-optimise`, which starts from `payment-links` (quick links included).

Rules kept: one file, no new dependencies, no big refactors, UI wording unchanged except for one new error message. The storage key `easybiz-proto-v1`, the IndexedDB name `easybiz-receipts` and the legacy backup marker `easybiz` are unchanged.

## Findings

Severity: High = real bug or security hole, Medium = worthwhile perf or data-safety gain, Low = polish. Status: Done or Deferred (with reason).

| # | Severity | Where | Finding | Fix | Risk | Status |
|---|---|---|---|---|---|---|
| 1 | High | `vExp`, `vLicAdd`, `vExpModal`, `vLicModal` (`<img src="${...}">`), `A.dorestore` | Photo data was put into an `src="..."` attribute without escaping. A hand-made backup file could carry a "photo" like `x" onerror="..."` and run script when opened. Restore also wrote any value into IndexedDB. | New `imgSrc()` only returns a `data:image/(jpeg\|png\|webp\|gif);base64,...` address, otherwise an empty string. Restore only stores photos that pass the same check and have a plain key. | Low. Photos the app makes (`shrink()`) always pass. | Done |
| 2 | Medium | `checkBackup` | Restore validation only checked `profile` and that `invoices` was an array. A damaged or hostile file (null list entries, string amounts, ids with quotes that end up unescaped in `data-id="..."`) was accepted and could break every screen after restore. | Every list must be an array of objects with plain string ids, invoices need numeric `no` and `amt` and text dates, expenses need numeric `amt` and a text date, `photos` must be an object. Valid backups, including legacy `easybiz` ones, still pass (tested). | Low. A backup from an older build that used odd ids would be refused with the existing "looks damaged" message. All ids the app has ever made are `letter + digits` or similar. | Done |
| 3 | Medium | `Store.save` | `localStorage.setItem` throws when storage is full or blocked. The error escaped the action, so the screen looked saved but nothing was written. The native path swallowed errors silently. | Both paths call `saveFailed()`, which shows a toast ("Sorry, your changes could not be saved on this device. Please save a backup now."). It runs after the action's own toast so it is not overwritten. | Low. New wording is the only UI change. | Done |
| 4 | Medium | `money`, `fmtDate`, `dm` | `toLocaleString` and `toLocaleDateString` build a new `Intl` formatter on every call. Lists call them several times per row. This was the main render cost. | Build `Intl.NumberFormat` and `Intl.DateTimeFormat` once and reuse them. Output is identical (checked by the regression numbers). | Low | Done |
| 5 | Low | `row()` | `esc(i.desc).slice(0,28)` cuts after escaping, so a description with `&`, `<` or quotes was cut shorter than 28 characters and could end in half an entity. | `esc(i.desc.slice(0,28))`. | Low | Done |
| 6 | Low | `shrink()` | In the fallback path an object URL was created and never revoked, and the `ImageBitmap` was never closed, so each photo held memory until the page closed. | Revoke the URL in `finally`, call `bmp.close()` after drawing. The 1280 px downscale and JPEG 0.72 were already in place. | Low | Done |
| 7 | Low | `IDB.open` | A failed open was cached forever, so one failure disabled receipts until the app was restarted. | Clear the cached promise on error so the next call retries. | Low | Done |
| 8 | Low | `#inv-msg`, `#share-t` textareas | Read-only text boxes had no accessible name. | Added `aria-label`. All other inputs already have a `<label for>`; the toast already has `role="status" aria-live="polite"`; modals trap focus and close on Escape. | None | Done |
| 9 | Low | Choice-button groups (`<label>` with no `for`, for example "When is it due?") | Screen readers do not link the visible label to the button group. | Wrap each group in `role="group"` with `aria-labelledby`. About 12 places. | Low, but touches many templates and screenshots do not change. | Deferred: wide edit for a small gain. Do it with the next accessibility pass. |
| 10 | Low | `render()` | The whole `#app` is rebuilt on each render. | Not needed. `save()` is only called on actions, never per keystroke (typing only updates the draft and one live preview line). Focus is not an issue because inputs are not re-rendered while typing. | n/a | Deferred: no problem found. |
| 11 | Low | `stats`, `totals`, `weekStats`, `tsStats`, `buildReminders`, `overlaps` | Searched for O(n^2) work. `stats`, `totals`, `tsStats` are one pass. `weekStats` calls `overlaps` and `onLeave` per shift, which is O(shifts in the week squared), tiny (about 15 shifts). `buildReminders` looks up the customer per invoice, O(invoices x customers). With 500 invoices and 2 customers none of these is measurable (see timings). | None. | n/a | Deferred: not a real cost at small-business size. |
| 12 | Low | `vToday` and `buildReminders` | Both count records for the backup nudge with the same expression, and "Customer pays" live text is built in two places. | Share a helper. | Low | Deferred: duplication is small and a helper adds indirection for two callers. |
| 13 | Low | `vToday` (`cust(i.cust).name`), `row()`, `vInv` | They assume the customer still exists. Delete customer is only offered when the customer has no invoices, so this cannot happen in normal use. A restored file could break it, but finding 2 now rejects most of those. | Add a fallback name. | Low | Deferred: no way to hit it through the app. |
| 14 | Info | Listeners | All listeners are registered once on `document` or `window` (click, input, keydown, change, toggle, popstate, visibilitychange) and the notification listener once in `boot()`. Nothing is added per render, so nothing leaks. | None. | n/a | No issue |
| 15 | Info | Escaping | All names, notes, descriptions, contacts, payment details, link labels and reminder text pass through `esc()` before they reach `innerHTML`. Pay links and quick links must be `https://` and are checked by `validatePayLink`, `linkCheckUrl` and `linkBuild` (so `javascript:`, `data:`, `http:`, embedded credentials and quote injection are rejected, tested). Reminder bodies go to the phone as plain text, not HTML. | None. | n/a | No issue |
| 16 | Info | Dead code | A scan for functions and constants referenced only at their definition found none. | None. | n/a | No issue |
| 17 | Info | Large inline strings | Templates are inline by design (single file). The SVG icon paths are already shared through `P` and `ic()`. | None. | n/a | Deferred: splitting is a refactor with no runtime gain. |
| 18 | Info | `app/scripts/build-web.mjs`, `patch-native.mjs` | Both pass `node --check`. They only copy files and patch native manifests. | None. | n/a | No issue |

## Before and after

Measured in headless Chromium with the same data: the staff demo plus 500 extra invoices and 500 extra expenses (503 invoices, 502 expenses, 181 KB of saved JSON). Each figure is the median of three runs, each run an average over 20 to 50 calls. "Before" is `HEAD` of `payment-links`, "after" is this change. Run with the sandbox clock.

| Measure | Before | After |
|---|---|---|
| File size (`wc -c`) | 169,854 bytes | 171,368 bytes (+1,514: new validation, comments) |
| Render Today | 7.10 ms | 3.80 ms |
| Render Get paid (500 invoices) | 11.75 ms | 3.80 ms |
| Render My money (about 500 rows) | 18.55 ms | 1.85 ms |
| `save()` (stringify and write 181 KB) | 0.40 ms | 0.40 ms |
| `stats()` | 0.04 ms | 0.04 ms |
| `totals()` | 2.56 ms | 0.34 ms |
| `weekStats()` | 0.06 ms | 0.04 ms |
| `buildReminders()` | 6.85 ms | 1.30 ms |

The file is a little larger because of the added checks. The speed-up comes from reusing the `Intl` formatters.

## Regression gate

Run in Playwright with the page clock fixed to 26 Dec 2026, in a normal page and with a mocked Capacitor (`?mock=1`: Preferences, LocalNotifications, Filesystem). The same script ran against the original file and this one. Both gave the same numbers except where a fix changes behaviour on purpose (restore validation, photo check, quota message).

| Check | Result |
|---|---|
| First-load staff demo | You are down $310.91, Money out $540.00 |
| After Add wages and super (estimate, 12% of wages) | You are down $1,467.31, Money out $1,696.40 |
| Roster this week | 90.5 h, $2,556.40 |
| Timesheets | 36 h, $1,032.50 |
| Ali annual leave | 58.46 h |
| Stock | $208.60 on hand, 2 to order |
| Licences | 1 expired, 2 due soon, 3 valid |
| Reminders (staff demo) | 12, all ids unique |
| Reminders with 100 extra invoices | 305 built, 305 unique ids, 60 scheduled |
| Backup and restore | Round trip equal, photo restored, legacy `easybiz` backup restored equal and still accepted |
| Junk backups rejected | 6 of 6 (the original rejected only 4 of the 6) |
| Hostile photo in a backup | Not stored, `imgSrc` returns an empty string |
| First invoice (GST registered) | 6 taps: Just me, Let's go, New invoice, Next, Review, Send |
| Payment-link nudge | Not shown on day 0 to 2 after sending, shown on day 3 and 4, shown on the due date, hidden once past due |
| Quick links | `mycafe`, `@my.cafe`, `@mycafe` and `mycafe.com.au` build the right https address. `javascript:`, `http:`, `data:`, quote injection and `user@host` links are rejected |
| Storage full | Toast shown, no exception (the original threw) |
| Escaped names | An `<img onerror>` customer name renders as text and does not run |
| Console and page errors | None |
| Syntax | `new Function` on the script contents passes, `node --check app/scripts/*.mjs` passes |

Scratch scripts are in `/projects/sandbox/work/` (not committed).

## Not implemented, and why

- Findings 9 to 13 and 17: see the table. Each is either many small template edits for a small gain, or a refactor with no measurable benefit at this data size.
- Splitting the file, a virtual list for very long lists, or caching `status()` per render: not needed at these timings (a 500-invoice list renders in under 4 ms).
- Storage quota handling beyond the toast: a real fix for a full device (for example moving photos out of the main store) belongs to the native build described in `docs/store-packaging-plan.md`.
