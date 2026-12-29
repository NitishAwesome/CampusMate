# CampusMate 2.0 — System Architecture

## 1. High-Level Architecture

```mermaid
flowchart TD
    Browser["Student Browser (Desktop / Tablet / Mobile)"]
    subgraph Static["GitHub Pages Static Host"]
        HTML["index.html — 7 Semantic Views & Modals"]
        CSS["style.css — Design Tokens & Responsive Layout"]
        JS["script.js — State, Router, Planner & Filter Engine"]
        Asset["assets/favicon.svg"]
    end
    LS[("LocalStorage (campusmate_v2_state)")]
    Botpress["Botpress Cloud Hosted Edge Runtime"]
    Resources["External Official Learning & Career Sites"]

    Browser --> HTML
    HTML --> CSS
    HTML --> JS
    HTML --> Asset
    JS <--> LS
    HTML -- "iframe + New Tab link" --> Botpress
    HTML -- "target=_blank noopener" --> Resources
```

## 2. Client-Side Routing
CampusMate uses lightweight **hash routing** (`#dashboard`, `#assistant`, `#planner`, `#resources`, `#career`, `#settings`, `#about`) so it works seamlessly on **GitHub Pages subpaths** (`/CampusMate/`) without server-side URL rewrite rules.

## 3. LocalStorage Data Schema (`campusmate_v2_state`)

```json
{
  "version": 2,
  "profile": {
    "name": "Student",
    "skillLevel": "Beginner",
    "defaultDailyHours": 3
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
      "hours": 1.5,
      "priority": "High",
      "completed": false,
      "generated": true
    }
  ],
  "careerChecklist": {
    "cc-1": true
  }
}
```

## 4. Rule-Based Study Planner Algorithm
The scheduling engine is **100% deterministic and transparent** (not an LLM):
1. Filters active subjects with `examDate >= today`.
2. Preserves all manual tasks (`generated: false`) and already-completed generated tasks (`completed: true`).
3. Plans up to a 14-day rolling horizon, capped at the student's daily hour budget (`1–12h`).
4. On each day, ranks eligible subjects using:
   ```text
   weight = (priorityScore * 2.0) + (difficultyScore * 1.5) + (5.0 / (daysLeft + 1))
   ```
   where `priorityScore ∈ {Low: 1, Medium: 2, High: 3}` and `difficultyScore ∈ {Easy: 1, Medium: 1.5, Hard: 2.2}`.
5. Selects the top 3 weighted subjects per day and allocates study hours proportionally (rounded to `0.5h` blocks).
6. Assigns study phase labels based on proximity to exam date:
   - First 40%: *Fundamentals & core concepts*
   - Middle 35%: *Practice problems & structured notes*
   - Final 25%: *Revision, past papers & mock test*
   - Exam day: *Exam-day quick review & key formulas*

## 5. Personalized Resource Matching
Resources are scored per user session based on:
- **Exact difficulty match** with `profile.skillLevel`: `+4` (adjacent level `+1`)
- **Direct category/keyword match** against active planner subjects: `+6`
- **Token overlap** with active planner subject names: `+3`

Top-scoring resources populate both the Dashboard strip and the **Recommended For You** section inside Learning Resources.

## 6. Security & Privacy Posture
- Zero API keys, secrets, or credentials embedded in source code.
- Strict HTML escaping (`escapeHTML()`) on all user-supplied text rendered into the DOM to prevent XSS.
- External links use `rel="noopener noreferrer"` with `target="_blank"`.
- Zero third-party analytics, trackers, or backend data collection.
