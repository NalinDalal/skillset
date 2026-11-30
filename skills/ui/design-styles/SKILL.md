---
name: design-styles
version: 1.0.0
description: "Design style catalog: minimalism, maximalism, Swiss design, brutalism, surrealism, neo-brutalism, neo-classical, neumorphism, scrapbook, glassmorphism, claymorphism, bento grid, pixel art, conceptual sketch, luxury typography, editorial design, Y2K aesthetic, ethereal, bohemian, dark mode UI, cyberpunk, anthropomorphic, Victorian, cybercore, synthwave, graffiti, mixed media, wabi-sabi. Use when the user asks 'which design style', 'visual direction', 'aesthetic', 'theme', 'look and feel', or wants to pick a style for a site or product."
---

# SOP: Design Style Catalog

## What this skill owns

A catalog of design styles. **Selected in Phase 1c of the ui-core pipeline** — before typography and token generation. Use it to pick a visual direction. Pair it with ui/ui-theme-picker for tokens and ui/refero-design for reference-locked direction.

## How to use this catalog (in the pipeline)

**Step 1 — Phase 1c of ui-core:** Pick 2-3 candidate styles from the list.

**Step 2 — Check "avoid" notes:** Rule out bad fits for the product type.

**Step 3 — Lock one style:** Stay consistent. Do not average multiple styles into a safe middle.

**Step 4 — Output to ui-core:** Provide the style family name, north star visual thesis, and do/don't rules. ui-core uses this to constrain the token generation and prevent drift.

## The styles

### Minimalism

Less is more. Whitespace, limited colour, strong typography.

Best for: SaaS, tools, portfolios. Avoid when the brand needs warmth or storytelling.

### Maximalism

More is more. Dense layouts, bold colour, layered elements.

Best for: creative studios, magazines, events. Avoid for utility products.

### Swiss design

Grid-based, sans-serif, objective, clean.

Best for: documentation, data products, agencies. Avoid for playful brands.

### Brutalism

Raw, unpolished, high contrast, default fonts.

Best for: portfolios, indie tools, statements. Avoid for enterprise trust.

### Surrealism

Dreamlike, unexpected imagery, distorted scale.

Best for: art, fashion, experimental brands. Avoid for functional products.

### Neo-brutalism

Brutalism with colour and polish. Thick borders, flat shadows.

Best for: indie SaaS, creator tools. Avoid for conservative buyers.

### Neo-classical

Classical proportions with modern execution.

Best for: luxury, finance, heritage brands. Avoid for tech-forward products.

### Neumorphism

Soft extruded shapes, same-colour shadows.

Best for: small controls, niche apps. Avoid for accessibility and contrast.

### Scrapbook

Collage, torn edges, handwritten notes, layered paper.

Best for: personal brands, communities. Avoid for corporate sites.

### Glassmorphism

Frosted glass panels, blur, transparency.

Best for: hero sections, overlays. Avoid as a full-page style.

### Claymorphism

Soft 3D clay-like shapes, pastel colours.

Best for: playful apps, children's products. Avoid for serious brands.

### Bento grid

Modular card grid with varied sizes.

Best for: feature overviews, dashboards. Avoid when content is long-form.

### Pixel art

Retro 8-bit visuals, blocky graphics.

Best for: games, retro brands, indie tools. Avoid for modern SaaS.

### Conceptual sketch

Hand-drawn, sketch-like, loose lines.

Best for: early-stage, ideation, creative tools. Avoid for polished products.

### Luxury typography

Large serif headlines, generous spacing, restrained colour.

Best for: fashion, hospitality, high-end services. Avoid for dense interfaces.

### Editorial design

Magazine-style layouts, strong imagery, column grids.

Best for: content sites, blogs, publications. Avoid for app shells.

### Y2K aesthetic

Chrome, gradients, bubbly shapes, nostalgic 2000s.

Best for: Gen-Z brands, fashion, music. Avoid for B2B.

### Ethereal

Light, airy, soft gradients, floating elements.

Best for: wellness, beauty, lifestyle. Avoid for data-heavy products.

### Bohemian

Warm, earthy, eclectic, textured.

Best for: lifestyle, travel, artisan brands. Avoid for tech products.

### Dark mode UI

Dark surfaces, light text, accent glow.

Best for: developer tools, media, gaming. Avoid for print-like content.

### Cyberpunk

Neon, glitch, high contrast, dystopian.

Best for: gaming, tech events, niche brands. Avoid for mainstream products.

### Anthropomorphic

Human-like characters, mascots, expressive faces.

Best for: consumer apps, education. Avoid for enterprise.

### Victorian

Ornate, decorative, vintage, serif-heavy.

Best for: heritage, literary, niche brands. Avoid for modern tools.

### Cybercore

Cyberpunk-lite. Neon accents on dark surfaces.

Best for: tech, gaming, crypto. Avoid for mainstream.

### Synthwave

Retro-futuristic, neon grids, sunset palettes.

Best for: music, gaming, retro brands. Avoid for B2B.

### Graffiti

Urban, spray-paint, bold, street.

Best for: youth brands, streetwear, music. Avoid for corporate.

### Mixed media

Photos, illustration, texture, collage combined.

Best for: editorial, creative campaigns. Avoid for consistent UI.

### Wabi-sabi

Imperfect, natural, aged, quiet.

Best for: craft, wellness, slow brands. Avoid for tech-forward products.

## Avoid pairing

- Neumorphism with glassmorphism. Both are surface effects. Pick one.
- Brutalism with luxury typography. They fight.
- Bento grid with editorial. Grids clash with columns.

## Pipeline integration rules

**ui-core Phase 1c locks exactly one style** before proceeding to:
- typography-picker (Phase 1b — but refero-design Phase 1a runs first)
- ui-theme-picker token generation (Phase 1d)
- anti-vibecode review (Phase 2a)

The locked style provides:
- Visual thesis (mood, density, structure)
- Do/don't rules (prevents token drift)
- Allowed palette range (constrains ui-theme-picker accent choice)
- Allowed radius/shadow policy (constrains component design)

**Related skills**

- ui/ui-theme-picker: tokens and theme selection (runs after design-styles locks one style)
- ui/refero-design: reference-based direction (runs before design-styles in Phase 1a)
- ui/anti-vibecode: design anti-patterns (runs after design-styles in Phase 2a)
- ui/typography-picker: font pairing (runs after refero-design in Phase 1a-b)
