# Review: Small Business Toolkit (2 zips)

Reviewed 26 Dec 2026. Scope: architecture, style, fitness for purpose.

## What the two zips are

| Zip | Role | Contents |
|---|---|---|
| 25 Product Catalogue (998 KB) | Customer deliverable | 25 products in 4 category folders. Each has `Clean.xlsx`, `Worked Example.xlsx`, `Quick Start.txt`. 50 workbooks. |
| Launch and QA Pack (2.5 MB) | Internal operations pack | Launch plan, roadmap, 25 listing drafts, pricing CSV, 62 preview PNGs, raw QA logs, build scripts. Not for customers. |

They are consistent with each other: 25 folders match 25 CSV rows and 25 listings, prices match in the CSV and listings, every product has a preview image, and Clean and Example formulas are identical in every file.

## Method

- Opened all 50 workbooks with openpyxl (formulas and cached values).
- Counted formulas, cached errors, validations, conditional formats, protection, hidden sheets, macros and external links.
- Dumped the row-level formulas of 20 products and hand-checked five worked examples.
- Compared Clean and Example formulas, the CSV, the listings and the previews.
- Re-derived the roadmap's QA claims from the raw QA JSON.
- Read the raw workbook XML and syntax-checked the build scripts.

Not done: opening the files in Excel, Google Sheets or LibreOffice. None is available in this sandbox, so the compatibility gate is still open (see Blockers).

## What is good

- Consistent architecture. Every entry row has a "Data check" column (`OK` / `Review: missing` / `Review: invalid` / `Review: duplicate`). Calculated cells return blank unless the row is `OK`, so bad rows never reach totals.
- Formulas use only universal functions (SUMIFS, COUNTIFS, EDATE, IFERROR, ROUNDUP, MOD and similar). No dynamic arrays, `_xlfn` functions, macros, external links or hidden sheets.
- No cached error values in any of the 50 files.
- Worked examples hand-check correctly:
  - Break-even: 1200 / (45-20) = 48 units, rounded up.
  - Margin: 50%, target price 37.29.
  - Overnight shift 21:00-05:00 with 0.5 h break: 7.5 paid hours.
  - Cash roll-forward: 2500 + 650 = 3150.
- Overnight shifts, overlap detection, duplicate IDs and zero or negative contribution are handled.
- The roadmap is candid about limits. Its numbers match the raw logs: 142 assertions, 0 failures, 25/25 recalculations passing, and only Inventory failing the style check.
- Scope disclaimers (not payroll, tax or accounting advice) are present in listings and quick starts.

## Blockers before selling

1. **Never opened in Excel or Google Sheets.** The pack says so. The files are written with `x:`-prefixed XML and have no `docProps`. They probably open, but this is unproven, and it is the main promise to buyers.
2. **Customer-facing text says "Pre-release" and "compatibility has not yet been certified".** This is in all 25 `Quick Start.txt` files. It must change once testing is done.
3. **Print area bug.** On 4 entry sheets (Cash Dashboard `Transactions`, Inventory `Stock Log`, Roster `Staff` and `Shifts`) the print area is the single cell `A1`, with no fit-to-page. Printing them gives an empty page. This is the "inventory print-scope mismatch" the roadmap lists, but it affects 3 of the 3 flagship products, not only Inventory. Affects 8 files.
4. **Iterative calculation is switched on in all 50 files** (`iterate="1"`, 100 iterations). This hides accidental circular references when buyers edit formulas. Turn it off.

## Should fix

- **Font.** Every cell uses Helvetica Neue, which Windows does not have. Excel will substitute another font, so column widths and text clipping may differ from the previews. The previews are generated renders, not Excel screenshots.
- **Examples drift.** Invoice tracker, maintenance scheduler and similar sheets use `TODAY()` against fixed 2027 sample dates. Buyers opening the examples later will see rows turn "Overdue", and the values will not match the screenshots.
- **No sheet protection.** Calculated cells can be overwritten. A password-free protect with the amber cells unlocked would help, but it conflicts with users extending rows. This is a product decision.
- **Limited input validation.** Only dropdowns exist. Numbers and dates rely on the Data check column. Cash forecast, break-even, margin, invoice tracker, leave, timesheet, marketing, maintenance and documents have no validation at all.
- **Thin test coverage.** 22 simple products get 5 assertions each (3 for one). The independent LibreOffice recalculation checks 1 cell per simple product, 3 per flagship. This is adequate as a smoke test, not as certification.
- **Duplicate handling.** The Cash Dashboard flags every copy of a duplicate ID, including the first, and excludes all of them from totals. Totals understate until the duplicate is fixed. It is flagged visibly, but buyers may be surprised.
- **Row limit is soft.** Summary ranges stop at row 209 (row 508 in flagships). Rows added below are silently ignored. The Quick Start says so, but nothing warns in the sheet.
- **Build is not reproducible.** Scripts hard-code `/workspace/scratch/6f4b47de22cf/...` and `/tmp/business-next`. They depend on `@oai/artifact-tool`, which is not bundled. The Source Build Notes admit this. The Python checks are dense (783-line `check_style.py`, one-liner JS) but syntax-clean.
- **Formula lint.** 23 of 25 files per set show check_formulas "failures". They are the intentional status-gated IFs the roadmap discloses, plus blank-row percentage results. Better to teach the linter to ignore them than to ship a log that shows red.

## Style notes

- The 25 Quick Start files and 25 listings share almost identical boilerplate. The only unique text is one sentence per product. This is good for consistency, but listings will look templated.
- Naming is inconsistent: "Small Business Cash Dashboard", "Weekly Staff Roster and Labour Planner" and "Inventory and Reorder Tracker" are title case, while the other 22 are sentence case.
- Zip file names contain spaces, which is fine but awkward to script.
- The Launch plan's "Sales & Marketing" bundle is the "Sales" folder in the catalogue.

## Pricing check (arithmetic only)

| Bundle | Sum of products | Proposed bundle | Discount |
|---|---|---|---|
| Finance | 99.60 | 49.95 | 50% |
| People | 70.70 | 39.95 | 43% |
| Operations | 92.65 | 49.95 | 46% |
| Sales | 40.80 | 29.95 | 27% |
| Whole catalogue | 303.75 | 99.95 | 67% |

The three flagships cost 59.85 together, which is 60% of the whole-catalogue price. The four themed bundles total 169.80 against 99.95 for everything, so the catalogue bundle undercuts the themed ones. I did not verify the Payhip, Etsy or Gumroad fees quoted in the launch plan.

## Verdict

The workbook engineering is sound and unusually well documented. The product is not yet fit to sell: the compatibility gate is open, customer text still says pre-release, and there are two real defects (print area, iterative calc) that are cheap to fix. Fix those, test in Excel and Google Sheets, then release.
