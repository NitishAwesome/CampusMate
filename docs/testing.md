# CampusMate 2.0 — Independent QA Corrective Update & Verification Report

> **Honesty Statement:** All results below reflect **actual checks executed on 2026-12-29** following the independent Chrome QA audit at `http://127.0.0.1:5500/index.html`. No screenshots, AI responses, or automated visual browser checks were fabricated. Automated Chrome DevTools screenshot capture remains unavailable in this environment because Chrome remote debugging (`chrome://inspect/#remote-debugging`) is not enabled here.

---

## 1. Summary of All 15 QA Items Addressed

| # | Priority | Issue | Status & Fix |
| --- | --- | --- | --- |
| 1 | **P0** | Study scheduler ignored subject-specific daily caps (`8 × 3h = 24h` instead of `≤ 2h/day`) | **FIXED & VERIFIED** — Replaced naive allocator with iterative **0.5h water-filling scheduler** enforcing BOTH `subj.dailyHours` AND global `profile.defaultDailyHours`, redistributing unused time to uncapped subjects |
| 2 | **P1** | Broken mobile header (`391px`) — clipped title, 3-line date, truncated `"Study Pla..."` | **FIXED** — `60px` compact mobile topbar, `white-space: nowrap; text-overflow: ellipsis`, subtitle date hidden `< 680px`, crisp `36×36` icon targets, user chip hidden on narrow phones |
| 3 | **P1** | Add Task button only jumped to top of Study Planner (`~1,900px` above form on mobile) | **FIXED & VERIFIED** — `goToAddTask()` navigates to `#planner`, scrolls `#quickTaskForm` into view, highlights the card, and focuses `#taskTitle` even if already on Planner |
| 4 | **P1** | Mobile chatbot horizontally clipped & pushed below verbose header | **FIXED** — Compacted `.assistant-banner` on mobile, enforced `width: 100%; max-width: 100%; min-width: 0; overflow: hidden;` on iframe container, responsive `calc(100dvh - 205px)` height, plus an **Expand / Done** true full-screen `100dvh` mobile chat toggle |
| 5 | **P1** | Skip-to-content (`#main-content`) triggered hash routing back to Dashboard | **FIXED & VERIFIED** — Click intercepted on `#skipToMainLink` (`preventDefault()`), focusing `#main-content` directly without changing `location.hash` |
| 6 | **P1** | Hidden mobile sidebar remained keyboard-focusable (`tabIndex=0`) | **FIXED & VERIFIED** — `syncSidebarInertState()` toggles `inert` and `aria-hidden="true"` when mobile drawer is closed; focus trap + `Esc` close + focus restore to `#mobileMenuBtn` + `aria-expanded` sync |
| 7 | **P1** | Mobile icon-only Add Task link lacked accessible name | **FIXED & VERIFIED** — Added permanent `aria-label="Add study task"` and `title="Add study task"` on `#topbarAddTaskBtn` and audited all icon-only controls |
| 8 | **P1** | Insufficient color contrast (3.29:1–3.77:1 on small text/badges/buttons) | **FIXED & MATH-VERIFIED** — All 19 audited light & dark token pairs now measure **`4.84:1` – `11.52:1`** (WCAG AA `>= 4.5:1`): teal buttons `#0f766e` (`5.47:1`), hover `#115e59` (`7.58:1`), success `#047857` (`5.21–5.48:1`), sidebar group labels `#94a3b8` (`6.11–7.53:1`), warning `#b45309` (`4.84:1`), danger `#b91c1c` (`5.91:1`), dark-mode solid tinted badge bgs |
| 9 | **P1** | Tabs lacked roving `tabindex`, arrow-key navigation & `aria-controls` | **FIXED & VERIFIED** — Implemented `setupRovingTablist()` + `aria-controls` + `role="tabpanel"` + `aria-labelledby` across `#taskFilterTabs`, `#focusModeTabs`, and `#careerTabs` (`14/14` tabs verified), plus modal focus trapping & focus restoration |
| 10 | **P2** | Career bookmarks missing from Learning Resources saved list | **FIXED & VERIFIED** — Unified **Saved Reading List (`N`)** combines both Learning Resources and Career Guidance bookmarks |
| 11 | **P2** | Quick search (`Ctrl+K`) excluded completed tasks | **FIXED & VERIFIED** — `buildCommandCatalog()` now includes both pending and completed tasks (labelled `Completed`), plus Career resources |
| 12 | **P2** | Hardcoded `"Botpress AI Connected"` indicator misleading during `"Connecting..."` | **FIXED & VERIFIED** — Replaced with neutral `"Hosted AI Assistant"` / `"Botpress Cloud Assistant"` label and neutral sky-blue indicator dot |
| 13 | **P2** | Overstated LocalStorage privacy claims (`"persist securely"`, `"never leaves"`) | **FIXED & VERIFIED** — Clarified that planner data/notes/bookmarks are stored unencrypted in LocalStorage and chatbot messages are processed externally by Botpress Cloud |
| 14 | **P2** | Visual clutter / repeated technical badges & tall mobile hero | **FIXED** — Removed redundant student-facing tech pills (`No Simulated Replies`, `Stored in LocalStorage`, `No Fabricated Vacancies`, `botId` pill), compacted mobile hero (hiding duplicate hero progress ring below `680px` so KPIs appear immediately), 2-col compact KPIs on mobile |
| 15 | **P2** | Historical activity/streak retained after deleting completed task without explanation | **FIXED** — Renamed panel to **7-Day Activity Log** with explicit note: *"Historical completions & focus sprints (kept if tasks are deleted)."* |

---

## 2. Automated Verification Results (Executed 2026-12-29)

### Static, Security & Contrast Checks
- `node --check script.js` → **PASS**
- CSS brace balance (`style.css`) → **`471 / 471` PASS**
- `getElementById()` DOM ID audit → **`0` missing**
- `#topbarAddTaskBtn` `aria-label` → **PASS**
- Tablist `role="tab"` + `aria-controls` + `tabindex` → **`14 / 14` PASS**
- Forbidden misleading copy check (`Botpress AI Connected`, `persist securely`, `Your data never leaves your browser`, `No Simulated Replies`) → **`0` remaining**
- WCAG AA contrast ratio script across 19 light/dark pairs → **`19 / 19` PASS (`4.84:1` – `11.52:1`)**
- External URLs (including Botpress URL) → **`45 / 45` HTTP `200`**
- Live Server (`http://127.0.0.1:5500/`) → **`index.html`, `style.css`, `script.js` all HTTP `200`**

### Node.js Runtime Regression & P0/P1/P2 Test Suite (`12 / 12` PASS)
1. **P0 Exact Repro (`1` subject `2h/day`, exam `+7d`, global `3h`):** `8` sessions, max `2h/day`, total `16h` (PASS)
2. **P0 Multi-Subject (`2h` + `2h`, global `3h`):** Every day `<= 3h` global cap AND every subject `<= 2h` cap (PASS)
3. **P0 Redistribution (`Alpha 1h` + `Beta 4h`, global `4h`):** `Alpha = 1h`, unused budget redistributed so `Beta = 3h` (PASS)
4. **P0 Manual Preservation & Skip Sundays:** Manual task survived regeneration; `0` non-exam Sundays scheduled (PASS)
5. **P1 Skip Link:** Focuses `#main-content` without leaving `#planner` (PASS)
6. **P1 Mobile Drawer A11y (`391px`):** `inert` set when closed, removed when open, focus restored to `#mobileMenuBtn` on close (PASS)
7. **P1 Add Task Focus:** Focuses `#taskTitle` directly even when already on Planner (PASS)
8. **P2 Unified Bookmarks:** Career bookmark (`car-cd-1`) visible inside Learning Resources `Saved Reading List (1)` (PASS)
9. **P2 Quick Search Completed Tasks:** Exact completed task title appears with `Completed` badge (PASS)
10. **P2 Exports (`.ics` & `.csv`):** Valid RFC-5545 `VCALENDAR` & CSV header row verified (PASS)
11. **P2 JSON Import/Export:** Corrupted JSON rejected without opening modal; valid JSON restored `Restored User` profile (PASS)
12. **P2 Focus Timer Guard:** Premature `< 60s` finish does not falsely increment session count (PASS)

---

## 3. Remaining Manual / Device Checks *(Pending User / Real Device)*

Because automated Chrome remote debugging (`chrome://inspect/#remote-debugging`) is not enabled in this environment, the following require manual confirmation in your browser and on an actual phone:
- [ ] Capture genuine **desktop (`1440×900`)** and **mobile (`391px`, `375px`, `320px`)** screenshots after hard-refreshing (`Ctrl+Shift+R`) `http://127.0.0.1:5500/index.html`.
- [ ] Verify the live **Botpress embedded iframe** internal message scaling on an actual mobile device (and test the **Expand / Done** full-screen toggle and **Open New Tab** fallback).
- [ ] Verify the **Print Preview** layout from Study Planner → **Print**.
- [ ] Test a full **Focus Timer** countdown completion + Web Audio chime + browser reload recovery.
- [ ] Verify GitHub Pages deployment once you push to `origin` (`https://github.com/NitishAwesome/CampusMate.git`).
