# Product Decision Log — Bridge

## ADR-001: Cut Social Discovery from the Core Experience

- **Context:** The first mobile prototype (`bridge-app`) shipped campus event lists, interest quizzes, and a social feed alongside stage checklists.
- **Evidence:** Across 300+ surveys and 60 student interviews, students cited missed immigration, enrollment, and internship-cycle timing windows as their sharpest pain point — never a shortage of campus social apps. In a 24-student SJSU usability pass, removing social/interest setup from intake moved onboarding completion directionally from `7/12 (58.3%)` to `10/12 (83.3%)`.
- **Decision:** Cut social discovery and community feeds from the product roadmap and web copy. Center the entire product on stage-sequenced checklists, hard-deadline explanations, and contextual Q&A (Bri).
- **Trade-off:** Sacrifices potential viral campus-event traffic in exchange for sharper value clarity and faster time-to-first-milestone.

## ADR-002: Public Zero-Login Interactive Preview on Web

- **Context:** Earlier versions of `bridged.vercel.app` routed visitors to a static marketing page, an external Google Form, and an internal Firebase `/login` ("Bridge Admin Login") dead-end.
- **Decision:** Embed a complete interactive stage-by-stage roadmap (`InteractiveRoadmap`) and Bri preview directly on `/` and `/demo`, move admin authentication to a secondary footer link, and surface a prominent banner on `/login` redirecting visitors to `/demo`.
- **Result:** Any student or reviewer can evaluate all four stages, toggle B.S./M.S. tracks, and inspect timing dependencies in one click.

## ADR-003: Reframe Small-N Beta Cohort Honestly as Usability Evidence

- **Context:** A 24-student SJSU onboarding comparison (`7/12 = 58.3%` vs. `10/12 = 83.3%`) has two-sided Fisher's exact `p = 0.371` and low statistical power.
- **Decision:** Never represent `n = 24` as a statistically significant A/B test. Publish exact Fisher's exact math (`p = 0.371`, `26.2%` power at `n = 12/arm`), PostgreSQL cohort/funnel SQL (`analytics/`), and an interactive two-proportion power calculator sizing the next intake experiment (`n = 84/arm`, `168` total for `+20 pp` MDE at `80%` power, `α = 0.05`).
