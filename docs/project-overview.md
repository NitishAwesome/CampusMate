# CampusMate 2.0 — Project Overview (Capstone Report Support)

This document maps CampusMate 2.0 directly to the core sections required for the final capstone report: **`SDG4_CampusMate_Nitish_Gupta.pdf`**.

## 1. Selected SDG & Rationale
- **Selected Goal:** United Nations Sustainable Development Goal 4 — **Quality Education** (*"Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all."*).
- **Why SDG 4:** Students across colleges frequently miss opportunities or lose productive study time because academic notices, study schedules, reliable free resources, and career prep tools are fragmented. A free, lightweight, browser-accessible hub lowers friction and supports equitable self-directed learning.

## 2. Problem Statement
College students often struggle to access academic information, organize study schedules, discover suitable learning resources, and receive timely academic guidance because information is scattered across different platforms.

## 3. Project Objective
Build a centralized, responsive, and accessible web platform combining:
1. A genuine AI-powered campus assistant (Botpress Cloud),
2. A personalized rule-based study planner with persistent task tracking, and
3. Verified, skill-level-aware learning resource and career preparation recommendations.

## 4. Proposed Solution
CampusMate 2.0 delivers a cohesive multi-view dashboard running completely client-side in HTML5, CSS3, and Vanilla JavaScript:
- **Central Dashboard** driven strictly by live `localStorage` data.
- **Live Botpress AI Assistant** accessible both embedded and in a new tab with copyable prompt chips (zero fake/simulated responses).
- **Rule-Based Study Planner** that distributes daily study hours proportionally by exam urgency, priority, and difficulty.
- **Verified Learning Library** spanning 8 core technical domains (32 official/free resources, HTTP-verified).
- **Career Guidance Hub** with 5 preparation tracks and a persistent Readiness Checklist.
- **Settings & Local Data Backup** (light/dark mode, display name, skill level, JSON export, safe reset).

## 5. Project Features vs. Honest Limitations

| Included Features | Prototype Limitations |
| --- | --- |
| Live Botpress Cloud integration (no simulated replies) | Official college policies must still be verified with the institution |
| Deterministic rule-based study scheduler & full CRUD | Planner does not use an LLM; schedules stay capped to a 14-day window |
| 32 verified learning resources across 8 CS/AI domains | Static catalog curated at build time (no live course API) |
| Career prep guides & persistent readiness checklist | No live job vacancy listings or placement guarantees |
| LocalStorage persistence + JSON export backup | Data is local to the current browser unless exported |
| Light/dark theme, responsive mobile/desktop UI, WCAG basics | No user accounts, backend database, or cross-device sync |

## 6. Future Scope
- Cross-device cloud sync and optional institutional SSO.
- Calendar export (`.ics`) for Google/Outlook Calendar.
- Integrated Pomodoro timer and study streak analytics.
- Multilingual interface for broader inclusivity.
- Institution-approved campus notice feeds integrated with Botpress.

## 7. Conclusion
CampusMate 2.0 demonstrates how practical, zero-cost web engineering paired with an existing hosted AI assistant can address real student productivity challenges while advancing UN SDG 4 – Quality Education. Developed by **Nitish Gupta** for the **Lenovo LEAP NextGen Scholar Program**.
