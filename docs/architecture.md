# CampusMate 2.0 — System Architecture

## 1. High-Level Architecture

```mermaid
flowchart TD
    Browser["Student Browser (Desktop / Tablet / Mobile)"]
    subgraph Static["GitHub Pages Static Host"]
        HTML["index.html — 8 Semantic Views & Modals"]
        CSS["style.css — Design Tokens (Light & Dark Themes)"]
        JS["script.js — State, Router, Scheduler, Timer & Filter Engine"]
        Asset["assets/favicon.svg"]
    end
    LS[("LocalStorage (campusmate_v2_state, v3)")]
    Botpress["Botpress Cloud Hosted Edge Runtime"]
    Resources["External Official Learning & Career Sites (45 HTTP-200 URLs)"]

    Browser --> HTML
    HTML --> CSS
    HTML --> JS
    HTML --> Asset
    JS <--> LS
    HTML -- "iframe + New Tab link" --> Botpress
    HTML -- "target=_blank noopener" --> Resources
```

## 2. Client-Side Routing (8 Views)
CampusMate uses lightweight **hash routing** across all 8 views so it works seamlessly on **GitHub Pages subpaths** (`/CampusMate/`) without server-side URL rewrite rules:
1. `#dashboard` — Dynamic KPIs, completion ring, 7-day activity log, Quick Study Notes & recommendations
2. `#assistant` — Live Botpress Cloud AI chatbot (responsive iframe, full-screen mobile mode & copyable prompts)
3. `#planner` — Configurable rule-based study planner, subject/task CRUD & `.ics`/CSV/Print exports
4. `#focus` — Pomodoro (`25m`), Deep Work (`50m`), Sprint (`15m`) & Break (`5m`) Focus Timer linked to tasks
5. `#resources` — 32 verified resources across 8 CS & AI domains + unified **Saved Reading List**
6. `#career` — 5 preparation tracks + persistent Readiness Checklist
7. `#settings` — Theme switch, display name, skill level, default hours, JSON Export/Import & Reset
8. `#about` — UN SDG 4 alignment, technology stack, limitations & developer attribution

## 3. LocalStorage Data Schema (`campusmate_v2_state`, `version: 3`)

```json
{
  "version": 3,
  "profile": {
    "name": "Student",
    "skillLevel": "Beginner",
    "defaultDailyHours": 3
  },
  "preferences": {
    "planHorizon": 14,
    "skipSundays": false,
    "focusSound": true
  },
  "theme": "light",
  "subjects": [
    {
      "id": "subj_...",
      "name": "Data Structures & Algorithms",
      "examDate": "2027-01-05",
      "dailyHours": 2,
      "difficulty": "Hard",
      "priority": "High",
      "goals": "Trees, graphs, DP & 15 practice problems"
    }
  ],
  "tasks": [
    {
      "id": "task_...",
      "subjectId": "subj_...",
      "subject": "Data Structures & Algorithms",
      "title": "Data Structures & Algorithms: Fundamentals & core concepts (Session 1)",
      "date": "2026-12-29",
      "hours": 2,
      "priority": "High",
      "completed": false,
      "generated": true
    }
  ],
  "bookmarks": ["py-3", "car-cd-1"],
  "notes": "Quick study reminders…",
  "careerChecklist": { "cc-1": true },
  "activityLog": {
    "2026-12-29": { "tasks": 2, "focusMinutes": 25, "sessions": 1 }
  },
  "focusStats": { "totalMinutes": 25, "totalSessions": 1 }
}
```

## 4. Rule-Based Study Planner Algorithm (`0.5h` Water-Filling)
The scheduling engine is **100% deterministic and transparent** (not an LLM):
1. Filters active subjects with valid `examDate >= today`.
2. Preserves ALL manual tasks (`generated: false`) and ALL already-completed generated tasks (`generated: true, completed: true`).
3. Pre-seeds per-subject session counters from preserved generated tasks so session numbers stay unique.
4. For each day in the configured rolling horizon (`7`, `14`, or `21` days; skips non-exam Sundays if enabled):
   - Deducts ALL preserved task hours on that day (manual + completed generated) from the global daily budget (`profile.defaultDailyHours`).
   - Deducts each subject's preserved task hours on that day from its personal cap (`subj.dailyHours`).
   - Skips creating a duplicate generated session for any subject that already has a completed generated session on that day.
   - Ranks remaining eligible subjects using:
     ```text
     weight = (priorityScore * 2.0) + (difficultyScore * 1.5) + (5.0 / (daysLeft + 1))
     ```
     where `priorityScore ∈ {Low: 1, Medium: 2, High: 3}` and `difficultyScore ∈ {Easy: 1, Medium: 1.5, Hard: 2.2}`.
   - Selects up to the top 4 weighted subjects and runs iterative **`0.5h` water-filling allocation**, giving each `+0.5h` step to the uncapped subject with the largest proportional deficit.
   - Mathematically guarantees: `existing + new <= subjCap` for every subject **and** `existing + new <= globalCap` for every day, redistributing unused time automatically.
5. Assigns phase labels based on proximity to exam date (`Fundamentals & core concepts` → `Practice problems & structured notes` → `Revision, past papers & mock test` → `Exam-day quick review & key formulas`).

## 5. Personalized Resource Matching & Unified Bookmarks
Resources are scored per user session based on:
- **Exact difficulty match** with `profile.skillLevel`: `+4` (adjacent level `+1`)
- **Direct category/keyword match** against active planner subjects: `+6`
- **Token overlap** with active planner subject names: `+3`
- **Saved bookmark bonus:** `+0.5`

The **Saved Reading List** inside Learning Resources unifies bookmarked entries from both `LEARNING_RESOURCES` (32 items) and `CAREER_TOPICS` (13 items, 12 unique URLs).

## 6. Security, Accessibility & Privacy Posture
- Zero API keys, secrets, or credentials embedded in source code.
- Strict HTML escaping (`escapeHTML()`) on all user-supplied text rendered into the DOM to prevent XSS.
- All external links use `rel="noopener noreferrer"` with `target="_blank"`.
- Planner data, notes, bookmarks, and activity logs persist unencrypted inside browser `localStorage`; chatbot messages are processed externally by Botpress Cloud.
- Single-source `BOTPRESS_URL` runtime sync (`syncBotpressLinks()`) ensures every anchor and iframe matches the configured endpoint.
- Keyboard-accessible design: skip-link route lock, `inert` mobile drawer with focus trap & restore, modal focus trapping, roving `tabindex` + arrow keys across all 14 tabs, and WCAG AA contrast (`20/20` audited pairs `4.84:1` – `14.52:1`).
