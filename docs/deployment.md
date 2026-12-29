# CampusMate 2.0 — Deployment & Capstone Submission Guide

## 1. Local Preview

```bash
cd d:\CampusMate
python -m http.server 8080
```
Open `http://localhost:8080` in your browser.

---

## 2. Publishing to GitHub *(Manual User Step)*

The workspace already has `origin` configured as `https://github.com/NitishAwesome/CampusMate.git`. When you are ready to publish:

```bash
git status
git add .
git commit -m "Build CampusMate 2.0 smart campus & learning assistant"
git push -u origin main
```

---

## 3. Enabling GitHub Pages

1. Open your repository on GitHub: `https://github.com/NitishAwesome/CampusMate`.
2. Navigate to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes for GitHub Actions to publish. Your live URL will be:
   `https://nitishawesome.github.io/CampusMate/`

Because all asset references use relative paths (`./style.css`, `./script.js`, `./assets/favicon.svg`) and navigation uses hash URLs (`#dashboard`, `#planner`, etc.), the app works cleanly under the `/CampusMate/` subpath.

---

## 4. Optional Botpress Webchat Snippet Update
If you later decide to switch from the hosted Botpress edge iframe to the official Botpress Webchat `<script>` widget, follow [../chatbot/instructions.md](../chatbot/instructions.md) and paste your snippet into the clearly marked comment block at the bottom of `index.html`.

---

## 5. Final Capstone Report Checklist (`SDG4_CampusMate_Nitish_Gupta.pdf`)

1. [x] Selected SDG and reason for selection *(see `docs/project-overview.md`)*
2. [x] Problem statement
3. [x] Project objective
4. [x] Proposed solution
5. [x] System architecture *(Mermaid diagram in `README.md` & `docs/architecture.md`)*
6. [x] Project features
7. [x] Technology stack
8. [x] Implementation details
9. [x] Actual application screenshots *(28 genuine PNGs in `docs/screenshots/`, indexed in `INDEX.md`)*
10. [x] Testing results *(documented in `docs/testing.md` — local + live production verified)*
11. [x] GitHub repository link *(`https://github.com/NitishAwesome/CampusMate` — Public, MIT License preserved)*
12. [x] Live application link *(`https://nitishawesome.github.io/CampusMate/` — Verified HTTPS, HTTP 200, 0 errors)*
13. [x] Future scope
14. [x] Conclusion
