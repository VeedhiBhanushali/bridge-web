# Bridge

Stage-by-stage roadmap and deadline sequencing web app for international students — from U.S. university applications through F-1 arrival, campus enrollment, and CPT/OPT career readiness.

**Live demo:** [bridged.vercel.app](https://bridged.vercel.app) · **Standalone interactive preview:** [bridged.vercel.app/demo](https://bridged.vercel.app/demo)

![Bridge Interactive Stage Roadmap](docs/screenshots/roadmap-demo.png)

## What It Does

International students rarely lack information; they miss irreversible timing windows (SEVIS I-901 before embassy interviews, F-1 full-time enrollment caps, Fall internship flash windows, and SJSU ISSS CPT/OPT lead times). Bridge collapses scattered rules into a four-stage checklist ordered by hard dependencies:

- **Interactive Stage Roadmap (`/#demo`, `/demo`):** Switch across `Applying`, `Admitted`, `Studying`, and `Career & CPT/OPT`, toggle `B.S. Undergrad` vs. `M.S. Grad` requirements, check off milestones live, inspect *why timing matters* dependency alerts, and open verified university/federal portals.
- **Bri Stage Assistant:** Contextual Q&A grounded in stage milestones and compliance lead times (with explicit non-legal disclaimers).
- **Transparent Research & Power Analysis (`/#research`):** Documents the scope cut removing social discovery after 300+ surveys and 60 student interviews, an honest small-n SJSU usability funnel teardown (`n = 24`, `58.3% -> 83.3%`, two-sided Fisher's exact `p = 0.371`), PostgreSQL cohort SQL, and an interactive two-proportion power calculator.
- **Operator Admin Console (`/dashboard`):** Firebase-backed admin views for campus checklist, cohort, and nudge management.

## Architecture

```text
bridge-web/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Main overview + embedded interactive roadmap & analytics
│   │   ├── demo/page.tsx             # Standalone zero-login interactive roadmap view
│   │   ├── login/page.tsx            # Operator login with direct link to public preview
│   │   └── dashboard/                # Firebase-backed admin console
│   └── components/
│       ├── Home/experience/
│       │   ├── index.tsx             # Product narrative & scope-cut decision showcase
│       │   ├── InteractiveRoadmap.tsx# 4-stage B.S./M.S. checklist + Bri preview
│       │   └── ResearchAnalytics.tsx # Scope cut, beta funnel SQL, interactive power calc
│       └── Layout/                   # Server metadata layout + Header / Footer
├── analytics/
│   ├── onboarding_funnel.sql         # PostgreSQL / Supabase onboarding funnel query
│   ├── retention_cohorts.sql         # Weekly active retention cohort SQL (W1–W4)
│   └── power_analysis.py             # Stdlib Fisher's exact & two-proportion power audit
└── docs/
    ├── prd.md                        # 1-page Product Requirements Document
    └── decision-log.md               # ADRs (social discovery cut, zero-login preview, stats)
```

Related mobile repository: [`VeedhiBhanushali/bridge-app`](https://github.com/VeedhiBhanushali/bridge-app) (React Native / Expo).

## Running Locally

Requires **Node.js 20+** and **Python 3.9+** (for the stdlib analytics script).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Run the statistical power and Fisher's exact audit:

```bash
python3 analytics/power_analysis.py
```

Build the static export (`out/`):

```bash
npm run build
```

## Documentation

- [Product Requirements Document](docs/prd.md)
- [Product Decision Log](docs/decision-log.md)
- [Onboarding Funnel SQL](analytics/onboarding_funnel.sql) · [Weekly Retention SQL](analytics/retention_cohorts.sql)
