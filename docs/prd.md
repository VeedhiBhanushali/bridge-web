# Product Requirements Document — Bridge

## Problem

International students in the United States rarely fail because official rules are hidden — university websites, USCIS pages, Reddit threads, and group chats already publish them. Students fail because **timing dependencies are invisible**: paying SEVIS I-901 after booking an embassy slot, dropping below F-1 full-time units during add/drop, or learning about August–October Summer internship recruiting windows in February.

## Evidence Base

- **300+ international student surveys** identifying missed timing windows (not lack of social feeds or links) as the primary source of stress and avoidable setbacks.
- **60 student interviews** (piloted at San José State University) mapping the four recurring stages: **Applying -> Admitted -> Studying -> Career & CPT/OPT**.

## Product Scope

### Included
1. **Stage & Track Intake:** Capture current stage (`Applying`, `Admitted`, `Studying`, `Career`) and degree track (`B.S.` vs. `M.S.`) in under 60 seconds.
2. **Dependency-Ordered Checklists:** Present stage-specific actions ordered by lead time, flagging hard deadlines (`Irreversible window`) and upstream blockers (`Blocks next step`), with links to official university and federal portals.
3. **Contextual Assistant (Bri):** Answer stage-grounded timing questions (CPT eligibility, SEVIS I-901 sequence, F-1 full-time enrollment caps, 90-day OPT filing window) inside the checklist workflow with explicit non-legal disclaimers.
4. **Public Interactive Roadmap Preview:** Zero-login web preview (`/` and `/demo`) letting students and reviewers test all four stages, B.S./M.S. tracks, and Bri immediately.

### Explicitly Cut
- **Social discovery feed & campus event browsing:** Cut after 60 interviews revealed students already rely on Discord, WhatsApp, and Instagram for social life, while onboarding friction from social setup reduced checklist completion.

## Analytics & Experimentation Standards

- Track onboarding step conversion and 30-day weekly active retention in SQL (`analytics/onboarding_funnel.sql`, `analytics/retention_cohorts.sql`).
- Enforce minimum sample-size power checks (`analytics/power_analysis.py`) before claiming causal A/B significance: small-n beta cohorts (`n = 24`, `58.3% -> 83.3%`, two-sided Fisher's exact `p = 0.371`, `26.2%` power) are reported strictly as directional usability evidence until the powered intake cohort (`n >= 84/arm`, `168` total for `+20 pp` MDE at `80%` power, `α = 0.05`) is collected.
