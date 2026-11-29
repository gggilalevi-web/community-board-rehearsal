# Session: page-skeleton
- Lane: Shared
- Branch: s/page-skeleton
- Allowed scope: index.html, styles.css, data.js, app.js, js/**, favicon.svg, docs/stack.md (file list only), docs/control.md (status table only), handoffs/page-skeleton.md
- IDs: M1 (foundation for US-001..US-005)
- Status: in progress
<!-- Status values: in progress | waiting | done | blocked. "waiting" = questions below, reply comes via the plan branch. -->

## Waiting for
1. **Scope conflict: `css/**`.** Contract item 5 says to create `css/calendar.css`, `css/members.css` and `css/tip-countdown.css`, and item 1 links them from `index.html`. But "Allowed scope" does not include `css/**`, so I have not created them. Without them the page logs 3 `ERR_FILE_NOT_FOUND` console errors, which fails the "no console errors" check. **Recommendation:** approve adding `css/**` to this session's scope. I'll then add the three one-line-comment files, rerun the checks, open the PR and ask for merge.

## Log
- claimed
- skeleton, data, stubs and docs pushed (ea6e973); stopped on the css/** scope question
- reply 001 received

## What changed
- `index.html`: `dir="rtl" lang="he"`, title, favicon, header, 4 sections (`#calendar`, `#members`, `#tip`, `#countdown`), each with an `h2` and its empty `*-root`, footer credit. Script and link order exactly per the contract.
- `styles.css`: `--charcoal/--lime/--green`, light background, `.card`, `.chip`, `.chip.is-active` (lime on charcoal only), `:focus-visible` ring, system Hebrew font stack, `.placeholder`. The `.board` grid is 1 column on mobile and 2 columns from 900px.
- `data.js`: `window.DATA` with 6 fields, 12 fake members (2 per field, no photos, phones or emails), 10 events (8 fake plus the 2 real ones; `club_meeting` on 02.11, 07.12 and 21.12, none between 30.11 and 07.12), and 10 tips. Every `field_id` resolves.
- `app.js`: each `init` runs in its own try/catch on DOMContentLoaded. A failure is logged with `console.warn` and the other sections still render.
- `js/calendar.js`, `js/members.js`, `js/tip-countdown.js`: stubs that define `window.Calendar`, `window.Members` and `window.TipCountdown` and write "בקרוב".
- `favicon.svg`: a lime swoosh on a charcoal square.
- `docs/stack.md`: the Logic and Data rows now mention `js/<module>.js` + `css/<module>.css`. `docs/control.md`: M0 is done, M1 is in progress.

## What to test
Automated so far, with headless Chromium over CDP from `file://` at 1280px and 375px:
- RTL (computed `direction: rtl`), title, favicon link, and 4 sections with their headings and the "בקרוב" placeholder.
- The credit is visible. The grid has 2 columns at 1280px and 1 at 375px. No horizontal scroll at either width.
- Brand vars resolve, the `DATA` counts are right, and all 3 globals have an `init`.
- Script and stylesheet order matches the contract.
- Console: no errors except the 3 missing `css/*.css` files (see Waiting for 1).
- Resilience: a copy with a `Calendar.init` that throws still renders the other 3 sections and logs only a warning.
- Owner, by hand: open the GitHub Pages link after merge. A session can't check Pages until it's on `main`.

## Open items
- The two real events have `location: 'יעודכן'` because the prompt gave no location. Replace it if there is a real one.

## Needs from others
- Planner: feature-session prompts (page-calendar, page-members, page-tip-countdown) need `css/<module>.css` in their Allowed scope, not only `js/**`.
