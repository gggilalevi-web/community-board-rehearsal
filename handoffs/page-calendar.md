# Session: page-calendar
- Lane: Feature
- Branch: s/page-calendar
- Allowed scope: js/calendar.js, css/calendar.css, handoffs/page-calendar.md
- IDs: M2, US-001, US-002
- Status: in progress
<!-- Status values: in progress | waiting | done | blocked. "waiting" = questions below, reply comes via the plan branch. -->

## Waiting for
1. PR #4 ready: https://github.com/gggilalevi-web/community-board-rehearsal/pull/4. Merge? Recommendation: yes. All behaviour items are in, and the 28 headless checks pass at 1280px and 375px with no console errors.

## Log
- claimed
- calendar built and pushed; 28/28 headless checks pass
- merged origin/main (already up to date); PR #4 opened; asked for merge
- reply 001 received

## What changed
- `js/calendar.js`: `window.Calendar.init(root, DATA)` (same contract). Month grid with Hebrew weekday headers (א׳–ש׳, Sunday first), RTL via the page direction. "Today", the opening month and each event's day/time all come from `Intl.DateTimeFormat` with `timeZone: 'Asia/Jerusalem'`. Month maths uses UTC noon dates, so the viewer's own zone never shifts a day.
- Prev/next buttons (`aria-label` "החודש הקודם" / "החודש הבא"). Cells are native `<button>`s (Enter/Space work) with `aria-pressed`, `aria-current="date"` on today and a Hebrew `aria-label` such as "היום, 30 בנובמבר 2026, אירוע אחד".
- Below the grid, for the selected day (today on load): `HH:MM`, title, location and a type label (`session` → סשן, `club_meeting` → מפגש מועדון, labels from docs/prd.md glossary). Empty day: "אין אירועים ביום זה". The list area is `aria-live="polite"`.
- All event text goes in through `textContent`; nothing from DATA is parsed as HTML. Nothing is hardcoded: the 30.11 session comes from `DATA.events`.
- `css/calendar.css`: `.cal-*` only. Today = lime ring plus a lime bottom bar, text stays charcoal. Selected = charcoal cell. The event dot is green, and lime only on the charcoal selected cell. Shared `.card` and the `--charcoal/--lime/--green` vars only; no edits to shared files.

## What to test
Automated (headless Chromium over CDP from `file://`, browser process run with `TZ=America/Los_Angeles` so Israel-time logic can't pass by accident; `Date` stubbed in the test only):
- Stub 2026-11-30 09:00 +02:00, 1280px: opens on נובמבר 2026; exactly one highlighted cell, 30; it is selected on load; list shows "איך לנהל פרויקט שלם עם Claude Code" at 10:00 with סשן and יעודכן; dots on 2, 9, 16, 23, 30; headers start א׳; day 1 sits under א׳ on the right (RTL); today's border is lime and its text is not lime; Hebrew aria-labels; cells are buttons with `aria-current="date"`.
- Navigation: next → דצמבר 2026 (dots 3, 7, 10, 15, 21; no today cell; list keeps 30.11), click 7 → 10:00 club meeting labelled מפגש מועדון; next → ינואר 2027; prev ×3 → אוקטובר 2026 (no dots); next → נובמבר 2026 with today 30 again.
- Click 1.11 → "אין אירועים ביום זה". Keyboard: Enter on 9.11 → Make session at 18:00, focus stays on the cell; Space on 2.11 → club meeting at 19:00.
- 375px: no horizontal scroll (document, body and the calendar card).
- Time zone edge: stub 2026-12-31 22:30 UTC → opens on ינואר 2027 with 1 highlighted (Israel date, not UTC/LA).
- Unstubbed clock: renders with one today cell.
- No console errors or warnings in any of the 4 page loads.
- Screenshots at 1280px and 375px reviewed by eye.
- Owner, by hand: look at it on GitHub Pages after merge (a session can't see Pages before `main`).

## Open items
- No arrow-key navigation inside the grid (Tab through buttons only); the prompt didn't ask for it. Can be added later if wanted.
- The test script lives in the session scratchpad, not the repo: tests are outside this session's scope.

## Needs from others
- None.
