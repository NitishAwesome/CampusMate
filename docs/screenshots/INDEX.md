# CampusMate 2.0 — Screenshot Evidence Index

All **28 screenshots** below were **genuinely captured** via Playwright + Google Chrome (`159.0.8154.113`) directly from the live running CampusMate 2.0 application and public GitHub / GitHub Pages deployment (zero mockups or fabricated responses).

---

## Dashboard (`docs/screenshots/dashboard/`)

| File | Caption / Feature Demonstrated | Recommended PDF Section |
| --- | --- | --- |
| `01-dashboard-light-populated.png` | Populated Dashboard in Light Mode with welcome hero, completion ring, 5 live KPIs, today's tasks, and upcoming exam countdowns | Section 9: Application Screenshots — Dashboard |
| `02-dashboard-activity-progress.png` | 7-Day Activity Log bar chart, auto-saved Quick Study Notes, and Subject-Wise Study Progress bars | Section 9: Dashboard Analytics & Persistence |
| `03-dashboard-recommendations.png` | Personalized Learning Resources strip matched to active planner subjects and Intermediate skill level | Section 9: Recommendation Engine |

## AI Assistant (`docs/screenshots/ai-assistant/`)

| File | Caption / Feature Demonstrated | Recommended PDF Section |
| --- | --- | --- |
| `01-botpress-interface.png` | Live embedded Botpress Cloud campus assistant with copyable Suggested Campus Prompts panel | Section 8 & 9: Botpress AI Integration |
| `02-admission-query-response.png` | Real admission-documents enquiry and actual Botpress AI response | Section 9: Live AI Assistant Evidence |
| `03-scholarship-query-response.png` | Real undergraduate scholarship enquiry and actual Botpress AI response | Section 9: Live AI Assistant Evidence |
| `04-placement-query-response.png` | Real internship & placement preparation query and actual Botpress AI response | Section 9: Live AI Assistant Evidence |
| `05-contextual-followup.png` | Contextual follow-up question referencing the prior placement answer inside the same conversation | Section 9: Contextual AI Conversation |

> *Note:* Botpress Studio internal configuration screenshots are managed separately in your private Botpress Cloud workspace (not accessed by automated tools to avoid exposing account credentials). Capture a clean cropped screenshot from Botpress Studio manually if required by your evaluator.

## Study Planner (`docs/screenshots/study-planner/`)

| File | Caption / Feature Demonstrated | Recommended PDF Section |
| --- | --- | --- |
| `01-subject-form-and-subjects.png` | Subject creation form (exam date, daily hour cap, difficulty, priority, goals) and active subjects list | Section 9: Study Planner Setup |
| `02-generated-schedule-and-tasks.png` | Generated rule-based schedule showing completed & pending tasks, filters, progress bar, and manual task preserved | Section 9: Rule-Based Scheduling Results |
| `03-scheduler-cap-verification.png` | P0 bug-fix verification: 1 subject with `2h/day` cap, exam `+7d`, global `3h` budget produces `8` sessions of `2h` each (`16h` total) | Section 10: Testing Results (P0 Verification) |

## Focus Timer (`docs/screenshots/focus-timer/`)

| File | Caption / Feature Demonstrated | Recommended PDF Section |
| --- | --- | --- |
| `01-focus-timer-active.png` | Active Pomodoro session linked to a Study Planner task with live SVG countdown ring & topbar pill | Section 9: Focus Timer |
| `02-focus-timer-logged-stats.png` | Focus Timer stats panel showing Today's Sessions, Minutes Today, All-Time Focus, and Current Streak | Section 9: Productivity & Streak Tracking |

## Learning Resources (`docs/screenshots/learning-resources/`)

| File | Caption / Feature Demonstrated | Recommended PDF Section |
| --- | --- | --- |
| `01-library-full.png` | Complete searchable Learning Resources library covering 8 CS & AI domains (32 verified links) | Section 9: Learning Library |
| `02-filtered-and-recommended.png` | Multi-filter results (`Machine Learning` + `Beginner`) paired with Recommended For You banner | Section 9: Filtering & Personalization |
| `03-saved-reading-list.png` | Unified **Saved Reading List** combining bookmarked Learning and Career resources | Section 9: Unified Bookmarks |

## Career Guidance (`docs/screenshots/career-guidance/`)

| File | Caption / Feature Demonstrated | Recommended PDF Section |
| --- | --- | --- |
| `01-internship-prep.png` | Internship Preparation tab with legitimate hubs (Google, Microsoft, GitHub) and Readiness Checklist | Section 9: Career Guidance |
| `02-resume-and-checklist.png` | Resume Building tab (Harvard Guide, Overleaf templates) with updated persistent Readiness Checklist | Section 9: Career Readiness Progress |

## Settings & About (`docs/screenshots/settings/`)

| File | Caption / Feature Demonstrated | Recommended PDF Section |
| --- | --- | --- |
| `01-settings-and-backup.png` | Profile personalization, theme toggle, LocalStorage summary, Export/Import JSON Backup & Reset | Section 9: Settings & Data Management |
| `02-about-sdg4.png` | About CampusMate 2.0 page highlighting UN SDG 4 – Quality Education, honest limitations & developer credit | Section 1–4 & 9: SDG 4 Alignment |

## Responsive Design (`docs/screenshots/responsive/`)

| File | Caption / Feature Demonstrated | Recommended PDF Section |
| --- | --- | --- |
| `01-desktop-light.png` | Full desktop (`1440×900`) true Light Mode | Section 9: Desktop UI (Light) |
| `02-desktop-dark.png` | Full desktop (`1440×900`) high-contrast Dark Mode | Section 9: Desktop UI (Dark) |
| `03-mobile-dashboard-391.png` | Mobile (`391×844`) Dashboard with compact header, timer pill & balanced KPI bento grid | Section 9: Mobile Responsiveness |
| `04-mobile-assistant-391.png` | Mobile (`391×844`) embedded live Botpress AI Assistant with clean unclipped input | Section 9: Mobile AI Assistant |
| `05-mobile-planner-391.png` | Mobile (`391×844`) Study Planner layout with readable header | Section 9: Mobile Study Planner |
| `06-mobile-nav-drawer-391.png` | Mobile (`391×844`) accessible navigation drawer open with backdrop blur | Section 9: Mobile Navigation Drawer |

## Deployment Evidence (`docs/screenshots/deployment/`)

- `01-github-pages-live.png` — Live public app verified running at `https://nitishawesome.github.io/CampusMate/` (`HTTP 200`, zero console errors, zero 404 assets)
- `02-github-repo.png` — Public GitHub repository showing README, MIT License & full project structure
