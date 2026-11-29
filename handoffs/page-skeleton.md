# Session: page-skeleton
- Lane: Shared
- Branch: s/page-skeleton
- Allowed scope: index.html, css/** (added by reply 001), styles.css, data.js, app.js, js/**, favicon.svg, docs/stack.md (file list only), docs/control.md (status table only), handoffs/page-skeleton.md
- IDs: M1 (foundation for US-001..US-005)
- Status: in progress
<!-- Status values: in progress | waiting | done | blocked. "waiting" = questions below, reply comes via the plan branch. -->

## Waiting for
1. PR #3 ready: https://github.com/gggilalevi-web/community-board-rehearsal/pull/3. Merge? Recommendation: yes. All contract items are in, and the file:// checks are clean at 1280px and 375px with no console errors.

## Log
- claimed
- skeleton, data, stubs and docs pushed (ea6e973); stopped on the css/** scope question
- reply 001 received: css/** approved; css stubs added, checks rerun clean
- PR #3 opened; asked for merge
- reply 002 received

## What changed
- `index.html`: `dir="rtl" lang="he"`, title, favicon, header, 4 sections (`#calendar`, `#members`, `#tip`, `#countdown`), each with an `h2` and its empty `*-root`, footer credit. Script and link order exactly per the contract.
- `styles.css`: `--charcoal/--lime/--green`, light background, `.card`, `.chip`, `.chip.is-active` (lime on charcoal only), `:focus-visible` ring, system Hebrew font stack, `.placeholder`. The `.board` grid is 1 column on mobile and 2 columns from 900px.
- `data.js`: `window.DATA` with 6 fields, 12 fake members (2 per field, no photos, phones or emails), 10 events (8 fake plus the 2 real ones; `club_meeting` on 02.11, 07.12 and 21.12, none between 30.11 and 07.12), and 10 tips. Every `field_id` resolves.
- `app.js`: each `init` runs in its own try/catch on DOMContentLoaded. A failure is logged with `console.warn` and the other sections still render.
- `js/calendar.js`, `js/members.js`, `js/tip-countdown.js`: stubs that define `window.Calendar`, `window.Members` and `window.TipCountdown` and write "בקרוב".
- `css/calendar.css`, `css/members.css`, `css/tip-countdown.css`: one-line comments, one per feature session.
- `favicon.svg`: a lime swoosh on a charcoal square.
- `docs/stack.md`: the Logic and Data rows now mention `js/<module>.js` + `css/<module>.css`. `docs/control.md`: M0 is done, M1 is in progress.

## What to test
Automated so far, with headless Chromium over CDP from `file://` at 1280px and 375px:
- RTL (computed `direction: rtl`), title, favicon link, and 4 sections with their headings and the "בקרוב" placeholder.
- The credit is visible. The grid has 2 columns at 1280px and 1 at 375px. No horizontal scroll at either width.
- Brand vars resolve, the `DATA` counts are right, and all 3 globals have an `init`.
- Script and stylesheet order matches the contract.
- Console: no errors, warnings or failed loads at either width.
- Resilience: a copy with a `Calendar.init` that throws still renders the other 3 sections and logs only a warning.
- Content scan: no external URLs, emails or phone numbers in page files (only the SVG xmlns).
- Owner, by hand: open the GitHub Pages link after merge. A session can't check Pages until it's on `main`.

## Open items
- The two real events have `location: 'יעודכן'` because the prompt gave no location. Owner: fine for the demo (reply 001).

## Needs from others
- None (feature prompts already list their own `css/<module>.css`, per reply 001).
