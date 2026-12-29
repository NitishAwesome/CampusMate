# CampusMate 2.0 — Verification & Regression Test Report

> **Standardized Test Baseline (2026-12-30):** All figures below reflect **actual reproducible checks** executed against the final codebase (`node tests/verify-app.js`, Chrome `159.0.8154.113`, and live production HTTPS verification).

---

## 1. Reproducible Automated Regression Suite (`node tests/verify-app.js`)

Run anytime with zero external dependencies:
```bash
node tests/verify-app.js
```

| # | Test Case | Result |
| --- | --- | --- |
| 1 | P0 single-subject cap (`2h/day`, `+7d`, global `3h` → `8 × 2h = 16h`) | PASS |
| 2 | Multi-subject cap & unused budget redistribution (`Alpha 1h` + `Beta 3h` = `4h`) | PASS |
| 3 | **Regeneration deducts completed generated hours & prevents duplicate sessions** | PASS |
| 4 | Completed generated `2h` session deducts from `3h` global cap (second subject gets `1h`) | PASS |
| 5 | Manual task hours deducted from both subject cap and global budget | PASS |
| 6 | Day fully consumed by manual `3h` task receives `0` new generated tasks | PASS |
| 7 | Sunday rest-day toggle skips non-exam Sundays (preserves exam-day Sunday) | PASS |
| 8 | Subject rename sync updates linked task `subject` & auto-title prefix | PASS |
| 9 | Skip-to-content route lock & mobile drawer `inert` + focus restoration | PASS |
| 10 | Unified Saved Reading List (Learning + Career) & `Ctrl+K` completed task search | PASS |
| 11 | RFC-5545 `.ics` / CSV exports & JSON import (rejects corrupt, restores valid) | PASS |
| 12 | Focus Timer `<60s` premature log guard & CSS brace integrity | PASS |

**Suite Result:** **`12 / 12` PASS**

---

## 2. Static, Accessibility & Contrast Verification

| Check | Actual Measured Result | Status |
| --- | --- | --- |
| JavaScript syntax (`node --check script.js`) | Zero syntax errors | PASS |
| CSS brace balance (`style.css`) | `471 / 471` balanced | PASS |
| DOM ID integrity (`getElementById` vs `index.html`) | `0` missing | PASS |
| Tablist ARIA (`role="tab"`, `aria-controls`, `tabindex`) | `14 / 14` compliant | PASS |
| External URLs + Botpress hosted URL | **`45 / 45` `HTTP 200`** | PASS |
| **WCAG AA Contrast Audit (Light & Dark tokens)** | **`20 / 20` pairs `>= 4.5:1`** (`4.84:1` – `14.52:1`) | PASS |
| Secrets / API keys / simulated AI logic scan | `0` found | PASS |

---

## 3. Live GitHub Pages Production Verification

Target URL: **`https://nitishawesome.github.io/CampusMate/`** (Google Chrome `159.0.8154.113`):

| Check | Actual Result | Status |
| --- | --- | --- |
| HTTP & HTTPS status | `200 OK` (Enforce HTTPS enabled) | PASS |
| Console errors / Page errors / Failed assets (`404`) | `0` / `0` / `0` | PASS |
| All 8 hash routes (`#dashboard` … `#about`) | `8 / 8` active | PASS |
| Live Botpress AI iframe & Q&A | Real responses captured (admissions, scholarships, placements, follow-up) | PASS |
| P0 Scheduler cap on live site | `8` sessions, max `2h/day`, `16h` total | PASS |
| Theme toggle (Light ↔ Dark) | True cohesive Light Mode + Midnight Navy Dark Mode | PASS |
| Responsive overflow (`1440`, `1024`, `768`, `391`, `375`, `320px`) | `0px` horizontal overflow across all widths | PASS |

---

## 4. Known Limitations
- Botpress Studio internal configuration screenshots are managed inside the developer's private Botpress Cloud workspace (not accessed by automated tools to avoid exposing credentials).
- Study plans, notes, bookmarks, and activity logs persist unencrypted in browser `localStorage`; use **Export JSON Backup** in Settings to keep a portable copy.
- Historical activity logs (`7-Day Activity Log` / `Study Streak`) are intentionally retained even if a completed task is later deleted, clearly noted in the Dashboard UI.
