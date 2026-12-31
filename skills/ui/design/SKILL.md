---
name: design
description: The single entry point for any UI or design work. Orchestrates a sequential design workflow: product understanding, visual direction, colour, typography, layout and spacing, components and interactions, motion, implementation, polish and verification. Each stage explores concrete options, presents reasoning, waits for approval, locks the decision into DESIGN.md, then advances. Invokes specialist skills only when their stage is active. Use when starting, redesigning, or auditing any interface. house-style is the law.
---

# Design

One entry point. One process. One decision at a time. This skill owns the
entire design job and decides when each specialist contributes.

Specialists are capabilities, not entry points. They run only when their
stage is active, and only for that stage's decision.

## Core rules

1. Never run every specialist at once. Activate one stage at a time.
2. Never silently change a locked decision. A later stage may flag a
   conflict and explain it, then wait for approval before changing.
3. Every approved stage updates `DESIGN.md` before advancing.
4. house-style wins on conflict.

## The process

## Capability mapping (read these files when the stage is active)

The runtime does not invoke skills automatically. When entering a stage,
read the listed SKILL.md (and references) explicitly.

| Stage | Capabilities (read on entry) |
|---|---|
| 1. Product understanding | product-messaging, product-site |
| 2. Visual direction | refero-design, design-styles |
| 3. Colour | ui-theme-picker |
| 4. Typography | typography-picker |
| 5. Layout and spacing | house-style, frontend-craftsmanship |
| 6. Components and interactions | composition-patterns, pick-ui-library, ask-base-ui, ask-rhf, ask-tanstack-table, ask-vaul, ask-virtuoso, ask-cmdk, ask-sonner |
| 7. Motion | motion, animaxxing, scroll-effects, style-animaxxing, gsap-* (as needed) |
| 8. Implementation | ui-engineering, react-best-practices, react-native-skills, imagegen, vitepress-docs, email-craft, html-ppt (as relevant) |
| 9. Polish and verification | impeccable, anti-vibecode, web-design-guidelines, launch-polish, launch-conversion, site-launch-readiness |

Aesthetic presets (design-taste-frontend, rosewell-ui, minimalist-ui, industrial-brutalist-ui, high-end-visual-design, gpt-taste, stitch-design-taste) are optional inputs to stage 2, not stages.

## Stage lifecycle

ENTER STAGE -> read DESIGN.md -> inspect dependencies -> activate capabilities -> explore alternatives -> present recommendation -> wait for feedback -> revise if needed -> receive approval -> lock decision -> update DESIGN.md -> advance.

A stage is not complete until approval is received. Never auto-advance.

## Specific-request entry

- New product: start at stage 1.
- Redesign: inspect existing UI, diagnose, then enter the earliest relevant stage.
- Colour only: enter stage 3, respecting locked direction/typography.
- Typography only: enter stage 4, respecting locked direction/colour.
- Implementation request: read DESIGN.md, enter stage 8, do not restart direction.
- Audit: enter stage 9.
- Resume: read DESIGN.md, find last completed stage, continue from next.


Run stages in order. Skip a stage only when the user says so, and record
the skip in `DESIGN.md`.

1. **Understand the product** (product-messaging, product-site)
   Inspect the existing app, user, positioning, constraints, gaps. Present
   findings and the design objective. Approve before advancing.

2. **Visual direction** (refero-design, design-styles)
   Research references. Propose two or three genuinely different
   directions. User selects or refines. Lock the direction.

3. **Colour** (ui-theme-picker)
   Explore palettes, contrast, accessibility. Propose options with
   reasoning against real UI elements. Approve. Lock palette.

4. **Typography** (typography-picker)
   Fonts, weights, hierarchy, scale. Uses locked palette. Approve. Lock.

5. **Layout and spatial system** (house-style, frontend-craftsmanship)
   Grid, spacing, density, radius, elevation. Approve. Lock.

6. **Components and interactions** (composition-patterns, component skills)
   Navigation, controls, forms, tables, states. Approve. Lock.

7. **Motion** (motion, animaxxing, GSAP specialists)
   What moves, how, why. Approve. Lock.

8. **Implementation** (ui-engineering, frontend-craftsmanship)
   Build using locked decisions only.

9. **Polish and verification** (impeccable, anti-vibecode, launch-polish)
   Visual quality, responsiveness, accessibility, completeness.

## DESIGN.md contract

A project-level file at the repo root. Every stage reads it before work
and writes its section after approval. Format:

```
# Design System

## Product
[context, audience, objective]

## Visual Direction
Status: LOCKED | PENDING
Direction: ...
References: ...

## Colour
Status: LOCKED | PENDING
Primary: ...
Accent: ...
Neutrals: ...
Semantic: ...
Contrast: ...

## Typography
Status: LOCKED | PENDING
Display: ...
Body: ...
Scale: ...

## Layout and Spacing
Status: LOCKED | PENDING

## Components
Status: LOCKED | PENDING

## Motion
Status: LOCKED | PENDING
```

A stage may not begin until its dependencies are LOCKED or explicitly
skipped. A stage may not modify an earlier LOCKED section without
explaining the conflict and getting approval.

## Stage transition

At the end of each stage: summarize the decision, write it to DESIGN.md,
state the next stage, wait for the user to proceed or redirect. Never
auto-advance without confirmation.
