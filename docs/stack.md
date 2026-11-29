# Stack: Community board
30.11.2026 - Custom (static), replaces the default Next.js/Vercel/Supabase stack

## 1. Summary
One static page: plain HTML + CSS + vanilla JavaScript. No build step, no backend, no database. Deployed by GitHub Pages from `main` (root).

## 2. Why not the default
Fake read-only data, one page, 25-minute delivery. Next.js, Supabase and Vercel add accounts, build and secrets with zero benefit here.

## 3. Stack
| Layer | Choice |
|---|---|
| Markup / style | `index.html`, `styles.css`, RTL (`dir="rtl"`, `lang="he"`) |
| Logic | `app.js` boots each section (ES2020, no frameworks, no npm); one `js/<module>.js` + `css/<module>.css` per section (`calendar`, `members`, `tip-countdown`) |
| Data | `data.js` exposing a global `DATA` object (works on `file://` and Pages, unlike `fetch` of JSON locally), read by each `js/<module>.js` |
| Time | `Intl.DateTimeFormat` with `timeZone: 'Asia/Jerusalem'` |
| Hosting | GitHub Pages, branch `main`, folder `/` |
| Brand | Autostrada: charcoal `#1A1D23`, lime `#C3EF00`, deep green `#5F7D00`; favicon + "נבנה באהבה על ידי אוטוסטרדה" credit |

## 4. Risks
- No CDN fonts required; use system Hebrew fonts so the page works behind content filters.
- Countdown depends on the visitor's clock; acceptable for a demo.

## 5. Versions
None to pin: no dependencies. Browser target: current Chrome/Edge/Firefox/Safari.
