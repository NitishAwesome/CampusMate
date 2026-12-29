# CampusMate 2.0 — Project Overview (Capstone Report Support)

This document maps CampusMate 2.0 directly to the sections required for the final capstone report: **`SDG4_CampusMate_Nitish_Gupta.pdf`**.

## 1. Selected SDG & Rationale
- **Selected Goal:** United Nations Sustainable Development Goal 4 — **Quality Education** (*"Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all."*).
- **Why SDG 4:** Students across colleges frequently miss opportunities or lose productive study time because academic notices, study schedules, reliable free resources, and career prep tools are fragmented. A free, lightweight, browser-accessible hub lowers friction and supports equitable self-directed learning.

## 2. Problem Statement
College students often struggle to access academic information, organize study schedules, discover suitable learning resources, and receive timely academic guidance because information is scattered across different platforms.

## 3. Project Objective
Build a centralized, responsive, and accessible web platform combining:
1. A genuine AI-powered campus assistant (Botpress Cloud),
2. A personalized rule-based study planner with persistent task tracking, focus sprints, and calendar exports, and
3. Verified, skill-level-aware learning resource and career preparation recommendations.

## 4. Proposed Solution (8 Integrated Views)
CampusMate 2.0 delivers a cohesive 8-view dashboard running completely client-side in HTML5, CSS3, and Vanilla JavaScript:
- **Dashboard (`#dashboard`):** Live KPIs, Study Streak, completion ring, 7-day historical activity log, Quick Study Notes, subject progress bars & recommendations.
- **AI Assistant (`#assistant`):** Live Botpress Cloud chatbot (responsive iframe, mobile full-screen `Expand / Done` mode, new-tab fallback, and copyable prompt chips — zero fake/simulated replies).
- **Study Planner (`#planner`):** Deterministic `0.5h` water-filling scheduler respecting both individual subject caps & global daily budgets, deducting existing completed and manual task hours to prevent duplicates/over-allocation, with `7`/`14`/`21`-day horizon, Sunday rest-day toggle, `.ics`, CSV, and Print exports.
- **Focus Timer (`#focus`):** Pomodoro (`25m`), Deep Work (`50m`), Quick Sprint (`15m`), and Break (`5m`) modes linked to study tasks with Web Audio chime and persistent streak logging.
- **Learning Resources (`#resources`):** 32 verified HTTP-200 resources across 8 CS & AI domains with filtering, personalization, and a unified **Saved Reading List** (Learning + Career bookmarks).
- **Career Guidance (`#career`):** 5 preparation tracks with legitimate external guides, bookmarks, and a persistent Readiness Checklist.
- **Settings (`#settings`):** True Light/Dark themes, display name, skill level, default daily hours, JSON Export/Import Backup with validation & Reset confirmation.
- **About & SDG 4 (`#about`):** Problem overview, SDG 4 alignment, technology stack, honest limitations & developer credit.

Also includes a global **`Ctrl+K` Command Palette** searching pages, resources, career guides, pending & completed tasks, and quick actions.

## 5. Project Features vs. Honest Limitations

| Included Features | Prototype Limitations |
| --- | --- |
| Live Botpress Cloud integration (no simulated replies) | Official college policies must still be verified with the institution |
| Water-filling rule-based scheduler deducting existing hours | Planner does not use an LLM; horizon capped at 7/14/21 days |
| Integrated Focus Timer, 7-day log & Study Streak | Historical activity logs remain even if a completed task is later deleted |
| 32 verified learning resources + unified bookmarks | Static curated catalog (no live course API) |
| Career prep guides & persistent readiness checklist | No live job vacancy listings or placement guarantees |
| LocalStorage persistence (`v3`), `.ics`/CSV/JSON export & import | Data is stored unencrypted in the current browser unless exported |
| True Light & Dark themes, WCAG AA (`20/20` pairs ≥ 4.5:1) | No user accounts, backend database, or cross-device sync |

## 6. Future Scope
- Optional cross-device cloud sync and institutional single sign-on (SSO).
- Spaced-repetition flashcard review mode tied to active subject goals.
- Admin-approved institution-specific Botpress knowledge base connectors.
- Multilingual interface support for broader SDG 4 inclusivity.
- Installable Progressive Web App (PWA) offline caching.

## 7. Conclusion
CampusMate 2.0 demonstrates how practical, zero-cost web engineering paired with a live hosted AI assistant can address real student productivity challenges while advancing UN SDG 4 – Quality Education. Developed by **Nitish Gupta** for the **Lenovo LEAP NextGen Scholar Program**.
