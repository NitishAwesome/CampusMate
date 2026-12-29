# CampusMate 2.0 — Botpress AI Assistant Integration Guide

> **Important Distinction:** This folder contains **documented sample configuration** (`instructions.md` and `knowledge-base.json`) for academic documentation and future maintenance. The **actual live AI chatbot** running in CampusMate 2.0 is hosted separately on Botpress Cloud and is connected via its live published URL below.

## 1. Live Hosted Botpress Assistant

- **Platform:** Botpress Cloud (Hosted Edge Runtime)
- **Active URL:** `https://vdk-viber-runtime-prod.bot.botpress.host/edge/?botId=019944ce-a871-4ef7-8dd1-d1de34cb0e67`
- **Capabilities Configured on the Live Bot:**
  - Admissions enquiries
  - Examinations & academic calendar guidance
  - Scholarships & financial aid FAQs
  - Campus facilities & student services
  - Internships & placements guidance
  - Contextual follow-up enquiries & fallback responses

CampusMate 2.0 **never simulates chatbot responses**. All AI conversation occurs directly inside the hosted Botpress instance via the responsive embedded frame or by opening the hosted URL in a new browser tab.

---

## 2. How to Swap in the Official Botpress Webchat `<script>` Snippet

If you later export an official **Botpress Webchat Embed Snippet** from Botpress Studio (**Integrations → Webchat → Embed Code**):

1. Open `index.html`.
2. Locate the clearly marked comment block near the bottom of `<body>`:
   ```html
   <!-- ============================================================
        BOTPRESS OFFICIAL WEBCHAT EMBED SLOT (OPTIONAL UPGRADE)
        Paste your Botpress Studio Webchat <script> tags below when
        switching from the hosted edge URL frame to the floating or
        embedded Webchat widget.
        Example (replace with YOUR real snippet from Botpress Studio):
        <script src="https://cdn.botpress.cloud/webchat/v2.x/inject.js"></script>
        <script src="https://files.bpcontent.cloud/.../config.js" defer></script>
        ============================================================ -->
   ```
3. Paste your real Botpress `<script>` tags inside that block.
4. *(Optional)* Update `BOTPRESS_URL` in `script.js` if you republish to a different shareable URL.
5. Commit and push to GitHub so GitHub Pages redeploys automatically.

> **Security Note:** Never paste secret API tokens, personal access tokens, or admin keys into client-side HTML/JS. Only use the public Botpress Webchat embed snippet or shareable hosted URL.

---

## 3. Sample Agent System Instructions *(Documented Reference Only)*

The following sample prompt reflects how a smart campus assistant aligned with UN SDG 4 can be instructed in Botpress Studio. It is provided as a **reference artifact** for the capstone project and does **not** overwrite the live bot's studio configuration.

```text
Role:
You are CampusMate AI, a helpful, concise, and student-friendly smart campus assistant aligned with UN SDG 4 (Quality Education).

Scope:
Assist college students with questions about:
1. Admissions (eligibility, documents, application timelines, counseling)
2. Examinations (schedules, hall tickets, grading, revaluation procedures)
3. Scholarships (merit-based, need-based, government portals, renewal rules)
4. Campus Facilities (library, labs, hostel, Wi-Fi, transport, student helpdesk)
5. Internships & Placements (preparation steps, eligibility criteria, career cell guidance)
6. Study Guidance (exam readiness tips, time management, official learning resources)

Response Guidelines:
- Be clear, polite, structured, and encouraging. Use short bullet points for multi-step processes.
- Ask a brief clarifying question when a student's enquiry is ambiguous (e.g., semester, program, or academic year).
- Maintain context across follow-up questions in the conversation.
- Never invent specific dates, fee amounts, cutoffs, scholarship awards, or company vacancies.
- Whenever information depends on official institutional policy or current academic calendars, remind the student to verify with their college administration, examination cell, or official portal.
- If a question falls outside campus and academic support, politely explain your scope and offer the closest relevant topic.
```

---

## 4. Verification & Maintenance Checklist

- [ ] Hosted Botpress URL opens with HTTP 200 in a fresh browser tab.
- [ ] Embedded frame loads cleanly on desktop and mobile; fallback button remains accessible.
- [ ] Copy-to-clipboard prompt chips work smoothly without simulating fake answers.
- [ ] Institutional disclaimers remind students to confirm official policies directly with their college.
