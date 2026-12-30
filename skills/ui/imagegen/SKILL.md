---
name: imagegen
description: Generates premium design images with image models: web section references, mobile app screens, brand kits, and image-first website builds. Use when the user wants design references, landing page images, app screen concepts, brand identity decks, or a website built from generated images. Replaces imagegen-frontend-web, imagegen-frontend-mobile, brandkit, and image-to-code-skill as one owned skill. Generates images only, except the image-to-code flow which implements what it generated. house-style is the law for taste. This file is the craft.
---

# Imagegen

> **Skill family:** `house-style` = law. [`ui-core`](../ui-core/SKILL.md) = full UI process. [`impeccable`](../impeccable/SKILL.md) = commands. [`motion`](../motion/SKILL.md) = motion job. [`pick-ui-library`](../pick-ui-library/SKILL.md) = library picks. [`prototype`](../prototype/SKILL.md) = divergence exploration. This skill = premium design *image references* (web, mobile, brand, image-to-code). Load `house-style` + this skill for design references; the generated images feed into `ui-core`/`prototype`/`image-to-code` for implementation.

One job, four modes. Pick the mode from the ask: web references, mobile
screens, brand kit, image to code. Details in references/. house-style
is the law for taste; this file is the craft of image generation.

## The rules that never bend

- One image per section. Never collapse a flow into one collage, never
  crop a section out of a bigger image: generate it fresh.
- Readable text. If the text feels small, the design is not finished.
- One controlled palette per project. Accent logic holds across every
  image.
- One design bible before any multi-image set: palette, type mood,
  spacing, radius, icon style, texture, navigation.
- No purple-blue AI gradients, no generic startup looks, no rainbow.
- No fake names, no filler copy, no meaningless marquees.
- Images are references a coder can recreate, not mood art.
- Mode decides framing: web images horizontal, mobile screens inside
  phone mockups, brand work on boards.

## Mode selection

- Landing page, marketing site, product page: web references
  (references/web.md).
- App concept, onboarding, app screens: mobile (references/mobile.md).
- Logo system, identity deck, brand board: brand kit
  (references/brandkit.md).
- Build a site from generated design: image to code
  (references/image-to-code.md).

## After every set

Run the mode's checklist: count, continuity, palette, readability,
framing, anti-slop. Fix what fails before delivering.

## Origin

Merged from four skills that were one job in four voices:
imagegen-frontend-web, imagegen-frontend-mobile, brandkit, and
image-to-code-skill. Their folders do not come back on sync. Their best
content lives in the references.
