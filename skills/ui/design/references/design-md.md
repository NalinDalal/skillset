# DESIGN.md template

Project-level design context. Created at repo root during the design
workflow. Every capability reads this file before work and writes its
section after approval.

```
# Design System

## Product
Status: LOCKED | PENDING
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

## Implementation
Status: LOCKED | PENDING

## Verification
Status: LOCKED | PENDING
```

Rules:
- A stage may not begin until its dependencies are LOCKED or skipped.
- A stage may not modify an earlier LOCKED section without explaining the
  conflict and getting approval.
- Rejected alternatives and reasons go under the relevant section.
