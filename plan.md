# Refinement brief execution plan (Homepage, Identity, Case Study, UX)

Stage 1 — Implementation (coder subagent):
1. Hero: restore DawnPulse visual (brief §1 supersedes removal), new supporting copy "I help SaaS, enterprise and AI teams turn complex workflows into clear, usable digital products."
2. Credibility heading → "Senior product design. From strategy to shipped experience."
3. SelectedWork: category, name, problem/value statement, prominent "Read case study" + subtler "View live product", full image clickable.
4. Remove breadcrumbs from CaseStudy.tsx and ServicePage.tsx (+ unused imports).
5. Case-study heroes: category/status, title, benefit statement, role/scope, primary action + "Discuss a similar project" secondary.
6. Case-study storytelling: group 15-part content into 7 chapters, varied layouts, restore section-label rendering.
7. Service page heroes: no breadcrumbs, benefit-led openers, one CTA.
8. AI decorative symbol audit — remove robot/brain/sparkle/neural/circuit/orb imagery if any exist.
9. Visual/UX polish: rhythm, contrast, focus styles, reduced-motion, mobile/tablet.
Build + prerender + portal sync.

Stage 2 — QA (verifier): desktop/tablet/mobile, all routes, form QA, keyboard/a11y.

Stage 3 — Commit + version + report. No deploy without approval.
