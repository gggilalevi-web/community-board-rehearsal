# Session: page-tip-countdown
- Lane: Feature
- Branch: s/page-tip-countdown
- Allowed scope: js/tip-countdown.js, css/tip-countdown.css, handoffs/page-tip-countdown.md
- IDs: US-004, US-005, BR-1, BR-2, M4
- Status: in progress
<!-- Status values: in progress | waiting | done | blocked. "waiting" = questions below, reply comes via the plan branch. -->

## Waiting for
1. PR #6 ready: https://github.com/gggilalevi-web/community-board-rehearsal/pull/6. Merge? Recommendation: yes. All behaviour items are in and 22/22 headless checks pass. Please confirm Open items 1 ("started" lasts until Israeli midnight, then the countdown moves to the next club meeting) and 2 (geresh ׳) with the merge.

## Log
- claimed
- tip + countdown built; 22/22 headless checks pass
- merged origin/main (already up to date)
- PR #6 opened; asked for merge
- reply 001 received

## What changed
- `js/tip-countdown.js`: `window.TipCountdown.init(tipRoot, countdownRoot, DATA)` (same contract).
  - Daily tip (BR-2): index = day-of-year of the Israeli date (Asia/Jerusalem) % `tips.length`. Shows the body and the field label from `DATA.fields` as a `.chip`. If the page stays open past Israeli midnight, the tip switches to the next one.
  - Countdown (US-005, BR-1): target = earliest `club_meeting` in `DATA.events` with `starts_at` in the future, parsed with `Date`. Days / hours / minutes / seconds with Hebrew labels (ימים, שעות, דקות, שניות), updated every second, plus the title and date as `יום ב׳, 07.12, 10:00` in Israel time. Remaining time is rounded up to whole seconds, so at exactly 7 days before the start it reads 7 / 00 / 00 / 00.
  - Accessibility: the digit grid is `aria-hidden`. A visually hidden summary (`aria-live="polite"`, e.g. "נותרו 7 ימים, 0 שעות ו־0 דקות") changes only once a minute. "המפגש התחיל" is `role="status"`.
  - All DATA text goes in through `textContent`; nothing is parsed as HTML.
- `css/tip-countdown.css`: `.tc-*` only. Digits are lime on charcoal (lime never on white). Shared `.card` / `.chip` and the root variables; no shared files edited.

## What to test
Automated (headless Chromium over CDP from `file://`, browser run with `TZ=America/Los_Angeles` so Israel-time logic can't pass by accident; `Date` stubbed in the test only, with the stubbed clock moving forward in real time): 22/22 pass.
- Stub 2026-11-30 10:00 +02:00: countdown reads 7 / 00 / 00 / 00; title "מפגש המועדון"; date "יום ב׳, 07.12, 10:00"; Hebrew labels. After 2 s it reads 6 days …:58 (it ticks).
- Accessibility: one `aria-live` element, outside the digits, and the digits are `aria-hidden`. A MutationObserver saw 0 changes to it over 3 s of ticking. Starting at 09:59:59, it changed once, from 7 ימים 0/0 to 6 ימים, 23 שעות ו־59 דקות.
- Stub 2026-12-07 10:00:01 +02:00 → "המפגש התחיל". Starting at 09:59:58 it reads 02 seconds and switches to "המפגש התחיל" while the page is open.
- Stub 2026-12-08 00:00:30 → counts to the next club meeting from DATA ("מפגש המועדון - סיכום שנה", יום ב׳, 21.12, 10:00). Stub 2026-12-25 (after the last one) → "המפגש התחיל".
- Tip: 30.11 at 00:00:05 and at 23:59:50 → same tip (t05 = day 334 % 10). 1.12 at 00:00:05 → t06, the next tip. 22:30 UTC on 30.11 (00:30 on 1.12 in Israel) → t06. Page left open from 23:59:58 → switches t05 → t06 at Israeli midnight.
- 375px: no horizontal scroll on the page or either card. Unstubbed clock: renders a tip and a countdown.
- No console errors, warnings or exceptions in any of the 14 page loads. Screenshots at 1280px, 375px and in the started state reviewed by eye.
- Owner, by hand: look at it on GitHub Pages after merge (a session can't see Pages before `main`).

## Open items
1. Deviation (decision for owner): the behaviour rule "earliest future club_meeting, else המפגש התחיל" conflicts with the check "10:00:01 on 7.12 reads המפגש התחיל", because e10 (21.12) is still in the future. To meet both and PRD US-005, a club meeting that started earlier on the current Israeli day shows "המפגש התחיל" until Israeli midnight; after that the countdown moves to the next club meeting. "המפגש התחיל" also shows once no future meeting is left. Recommendation: keep it this way.
2. The date uses the Hebrew geresh (`ב׳`, same as the calendar) instead of the ASCII apostrophe in the prompt. Recommendation: keep it for consistency.
3. GitHub Pages is not this session's job (planning chat enables it after merge). Expected URL: https://gggilalevi-web.github.io/community-board-rehearsal/

## Needs from others
- None.
