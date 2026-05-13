# NURS-6630C PMHNP Portfolio Site

A multi-module web portfolio for Pearl Graham's MSN-PMHNP coursework at Walden University.

## Open the site

Open **`index.html`** in any modern browser. No build tools, no server, no install. All three pages work via direct file open or via a local static server.

## File map

```
index.html                          Portfolio landing page (course modules)
│
├── NURS-6630 Study Guide.html      Course 1, Module 1: Interactive Study Guide
│   ├── styles.css                  Shared design system (used by all pages)
│   ├── app.jsx                     React app for the study guide
│   ├── data.js                     Study guide content (15 sections)
│   └── tweaks-panel.jsx            Theme/density customization panel
│
├── NURS-6630 Exam Practice.html    Course 1, Module 2: Exam Practice
│   ├── exam-styles.css             Module-specific styles (builds on styles.css)
│   ├── exam-app.jsx                React app with Practice/Quiz/Simulator modes
│   └── exam-data.js                Question bank (100 midterm questions)
│
└── NURS-6630 Study Guide-print.html  Print-optimized version of study guide
```

## What's new in this build

### Study guide fixes
- **Section titles no longer hidden behind topbar** (`scroll-margin-top` increased to 88px)
- **Dark mode now applies fully to sidebar** (data-theme propagated to both `html` and `body`)
- **References restored with full APA citations and DOIs** (was previously stripped)
- **Mobile sidebar collapses to a MENU button** (no longer forces users to scroll past 15 TOC items)
- **Mobile tables now horizontally scrollable** (no more cramped wrapping)

### New: Exam Practice module
- **100 midterm practice questions** with 4 options, correct answer, rationale, topic tag
- **Three study modes:**
  - **Practice** — one question at a time, reveal answer + rationale immediately, filter by topic, drill wrong-answer queue
  - **Quiz** — randomized batch of 10/25/50 questions, grade at end, review incorrect with rationales
  - **Simulator** — full 100-Q timed exam (90 min), no feedback during, performance breakdown by topic at end
- **Persistent progress** via localStorage (per exam)
- **Topic taxonomy** maps to study guide sections (cross-linking foundation laid)
- **Final Exam module** stubbed as "Coming Soon" pending question verification

### New: Portfolio landing
- Top-level entry point at `index.html` with course block + future module placeholders
- ANCC PMHNP-BC capstone shown as future "Coming Soon" milestone

---

## IMPORTANT: Question stem reconstruction caveat

The midterm questions in `exam-data.js` are based on a chat record where answers and rationales were provided in response to exam screenshots. Those original screenshots are no longer in context.

**What is verbatim from the source chat:**
- The correct answer for each question (Q1–Q100)
- The clinical rationale for each answer

**What is reconstructed:**
- The question stem text (the clinical scenario)
- The 3 distractor options

Each reconstruction is tightly constrained by the original correct answer + rationale, so they should be very close to the original questions — but **Pearl should review each question stem** against any notes or recollection before relying on these for high-stakes prep. Flag any discrepancies and they can be corrected in `exam-data.js`.

### Privacy posture

The Exam Practice module:
- Is **not linked from the portfolio landing page** by default (user must navigate directly to `NURS-6630 Exam Practice.html`)
- Displays a privacy banner stating "Personal study tool. Not for distribution."
- Should not be shared, indexed, or made public

---

## Design system

All pages share a unified design language:
- **Display font:** Crimson Pro (serif, editorial)
- **Body font:** IBM Plex Sans
- **Mono font:** IBM Plex Mono (labels, metadata)
- **Color palette:** Cream/paper/dark theme variants with terracotta clay accent
- **Density:** Compact/cozy/airy options
- All variables defined in `styles.css` `:root` and `[data-theme]` selectors

## Roadmap (potential next builds)

1. Verify and populate final exam questions
2. Cross-link exam rationales to specific study guide sections (foundation already in `topics` mapping)
3. Add Week 2-10 assignment archive as another module per course
4. Build out additional NURS courses as Pearl progresses through the program
5. Aggregate cross-course question bank for the ANCC PMHNP-BC capstone simulator
