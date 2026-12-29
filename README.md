# CampusMate 2.0 — AI-Powered Smart Campus & Learning Assistant

[![UN SDG 4](https://img.shields.io/badge/UN%20SDG%204-Quality%20Education-C5192D?style=flat-square)](https://sdgs.un.org/goals/goal4)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/Vanilla%20JS-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-0D9488?style=flat-square)](./LICENSE)

**CampusMate 2.0** is a lightweight, responsive, browser-first educational web platform built by **Nitish Gupta** for the **Lenovo LEAP NextGen Scholar Program — Artificial Intelligence Capstone Project**.

It brings together a live **Botpress AI Campus Assistant**, a deterministic **rule-based Personalized Study Planner**, curated **verified Learning Resource Recommendations**, **Career Guidance**, and **LocalStorage-backed Settings** — with zero backend dependencies, zero paid APIs, and full GitHub Pages compatibility.

---

## Problem Statement

College students often struggle to access academic information, organize study schedules, discover trustworthy learning resources, and receive timely academic guidance because information is scattered across different portals, chat threads, and websites.

## Objective

Provide a centralized, accessible, and easy-to-deploy web platform combining an AI-powered campus assistant, personalized study planning, and curated learning resource recommendations.

## UN SDG 4 Alignment — Quality Education

CampusMate 2.0 directly supports **United Nations Sustainable Development Goal 4 (Quality Education)** by:
- Expanding **24/7 accessible academic guidance** through a published Botpress AI chatbot.
- Offering a **free, device-friendly study planner** that turns exam deadlines into structured daily sessions.
- Curating **open, authoritative educational documentation and courses** across 8 core CS & AI domains.
- Eliminating cost and infrastructure barriers via pure static web technologies deployable on GitHub Pages.

---

## Key Features

- **Dynamic Dashboard (`#dashboard`):** Live KPI cards (including Study Streak), completion ring, today's tasks checklist (with direct Focus launch), upcoming exam countdowns, 7-day activity bar chart, auto-saved Quick Study Notes, subject-wise progress bars, personalized resource strip, and quick navigation — all computed strictly from real `localStorage` data.
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Instant keyboard-navigable search across all 8 views, 32 verified learning resources, pending tasks, and quick actions (theme toggle, Botpress launch, schedule generation, `.ics` export).
- **AI Assistant (`#assistant`):** Integrates the existing live published **Botpress Cloud chatbot** via a responsive embedded frame with loading/fallback states, a prominent **Open Full-Screen in New Tab** button, categorized copy-to-clipboard campus prompt chips (with legacy fallback), and a documented integration slot for an official Botpress Webchat `<script>` embed snippet. **No simulated or fake AI responses.**
- **Personalized Study Planner (`#planner`):** Clearly labeled **rule-based scheduling engine** with configurable **Schedule Horizon** (`7`/`14`/`21` days) and **Skip Sundays** toggle. Add subjects with exam dates, daily hour caps, difficulty, priority, and learning goals; generate realistic daily study sessions; create/edit/delete/filter/search tasks; **export to `.ics` (Google/Apple/Outlook Calendar)**, **CSV**, or **Print**; and optionally load a one-click sample plan.
- **Focus Timer (`#focus`):** Distraction-free Pomodoro (`25m`), Deep Work (`50m`), Quick Sprint (`15m`), and Short Break (`5m`) modes with animated SVG ring, task linking, topbar/sidebar live countdown pills, optional Web Audio completion chime, and automatic streak/activity logging.
- **Learning Resource Recommendations (`#resources`):** Searchable, filterable library of 32 verified external resources covering **Java, Python, DSA, Machine Learning, Deep Learning, NLP, Web Development, and Artificial Intelligence**, paired with a skill-level + subject-matched recommendation engine and persistent **Bookmarks (`Saved Only`)**.
- **Career Guidance (`#career`):** Five focused tracks (*Internship Preparation*, *Resume Building*, *Technical Interviews*, *Programming Practice*, *Career Development*) with trusted external guides, bookmarking, and a persistent Readiness Checklist. No fabricated job listings or placement guarantees.
- **Settings (`#settings`):** Light/Dark theme switcher, display name customization, skill level & default hours configuration, LocalStorage usage readout, **Export & Import JSON Backup**, sample data loader, and Reset All Data with confirmation modal.
- **About & SDG 4 (`#about`):** Problem overview, SDG 4 impact, feature summary, technology stack, honest prototype limitations, future scope, and developer attribution.

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| Structure & Semantics | HTML5 (accessible landmarks, labels, ARIA live regions) |
| Styling & Themes | CSS3 (custom properties, Grid/Flexbox, light/dark modes) |
| Application Logic | Vanilla JavaScript (ES6+, zero frameworks) |
| AI Chatbot | Hosted Botpress Cloud (live edge runtime URL) |
| Persistence | Browser `localStorage` (`campusmate_v2_state`) |
| Version Control & Hosting | Git, GitHub & GitHub Pages |

---

## System Architecture

```mermaid
flowchart LR
    User["Student Browser (Desktop / Tablet / Mobile)"]
    subgraph App["CampusMate 2.0 Static App (GitHub Pages)"]
        UI["HTML5 Semantic Views & Accessible UI"]
        CSS["CSS3 Design Tokens (Navy / Teal, Light & Dark)"]
        JS["Vanilla JS Controller (Router, Planner, Recommender)"]
        LS[("LocalStorage (campusmate_v2_state)")]
    end
    BP["Hosted Botpress AI Chatbot"]
    Ext["Verified Official Learning & Career Resources"]

    User --> UI
    UI <--> CSS
    UI <--> JS
    JS <--> LS
    UI -- "Embed Frame / New Tab" --> BP
    UI -- "Validated Links" --> Ext
```

See [docs/architecture.md](./docs/architecture.md) for the LocalStorage schema and rule-based scheduling formula.

---

## Project Structure

```text
CampusMate/
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
├── .gitignore
├── assets/
│   └── favicon.svg
├── chatbot/
│   ├── instructions.md
│   └── knowledge-base.json
└── docs/
    ├── project-overview.md
    ├── architecture.md
    ├── testing.md
    ├── deployment.md
    └── screenshots/          # 28 genuine Chrome screenshots + INDEX.md
└── tests/
    └── verify-app.js         # 12 reproducible Node.js regression tests
```

---

## Installation & Local Usage

No build tools or `npm install` are required.

```bash
# 1. Clone the repository
git clone https://github.com/NitishAwesome/CampusMate.git
cd CampusMate

# 2. Run a lightweight local static server (Python 3)
python -m http.server 8080

# 3. Open in your browser
# http://localhost:8080
```

You can also open `index.html` directly, though a local HTTP server is recommended for consistent browser behavior and testing.

---

## Botpress Integration

- **Active Hosted Chatbot URL:**  
  `https://vdk-viber-runtime-prod.bot.botpress.host/edge/?botId=019944ce-a871-4ef7-8dd1-d1de34cb0e67`
- **Optional Webchat Embed Snippet:** To switch to the official Botpress Studio `<script>` widget, paste your snippet inside the clearly marked `BOTPRESS OFFICIAL WEBCHAT EMBED SLOT` comment block at the bottom of `index.html`.
- **Sample Config vs. Live Bot:** Files in [`chatbot/`](./chatbot/) (`instructions.md` and `knowledge-base.json`) are **documented sample reference artifacts**. The actual live chatbot behavior and knowledge base are hosted and managed inside Botpress Cloud.

---

## Live Application

- **Live Site (GitHub Pages):** [https://nitishawesome.github.io/CampusMate/](https://nitishawesome.github.io/CampusMate/) *(Verified live over HTTPS — `0` console errors, `0` failed assets)*
- **GitHub Repository:** [https://github.com/NitishAwesome/CampusMate](https://github.com/NitishAwesome/CampusMate)

## Deployment (GitHub Pages)

Detailed steps are in [docs/deployment.md](./docs/deployment.md). GitHub Pages is configured to deploy from branch **`main`** and folder **`/ (root)`** with **Enforce HTTPS** enabled.

---

## Screenshots

Genuine application screenshots captured in Google Chrome (desktop Light/Dark, live Botpress AI Q&A conversations, Study Planner P0 verification, Focus Timer, Learning Resources, Career Guidance, Settings/About, and mobile `391px` views) are organized in [`docs/screenshots/`](./docs/screenshots/) and cataloged in [`docs/screenshots/INDEX.md`](./docs/screenshots/INDEX.md).

| Desktop Light Mode | Desktop Dark Mode |
| :---: | :---: |
| ![Dashboard Light Mode](./docs/screenshots/responsive/01-desktop-light.png) | ![Dashboard Dark Mode](./docs/screenshots/responsive/02-desktop-dark.png) |

| Live Botpress AI Assistant | Mobile Dashboard (`391px`) |
| :---: | :---: |
| ![Live Botpress AI Response](./docs/screenshots/ai-assistant/02-admission-query-response.png) | ![Mobile Dashboard](./docs/screenshots/responsive/03-mobile-dashboard-391.png) |

---

## Limitations & Disclaimer

- **Educational Prototype:** Official college policies, examination schedules, fees, and scholarship deadlines must always be verified directly with the respective institution.
- **Client-Side Persistence:** Planner data, notes, bookmarks, and activity logs are stored unencrypted in the local browser (`campusmate_v2_state`, schema `v3`); clearing browser data removes them unless exported as a JSON backup from **Settings**. Chatbot messages are processed externally by Botpress Cloud.
- **Rule-Based Planner:** Study scheduling uses a deterministic `0.5h` water-filling algorithm (respecting individual subject caps, global daily budget, and deducting existing completed/manual task hours) rather than a generative AI model.
- **Career Guidance:** Lists preparation guides only — no invented vacancies or placement guarantees.

## Future Scope

- Optional cloud authentication and cross-device sync.
- Spaced-repetition flashcards linked to active planner subjects.
- Admin-approved institution-specific Botpress knowledge base connectors.
- Multilingual interface support for broader SDG 4 accessibility.
- Installable Progressive Web App (PWA) offline support.

---

## Developer Information

- **Developer:** Nitish Gupta
- **Program:** Lenovo LEAP NextGen Scholar Program — Artificial Intelligence Capstone Project
- **Selected SDG:** United Nations Sustainable Development Goal 4 – Quality Education
- **Repository:** [https://github.com/NitishAwesome/CampusMate](https://github.com/NitishAwesome/CampusMate)
- **License:** [MIT License](./LICENSE)
