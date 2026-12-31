---
name: motion
description: Motion capability invoked by the design skill during the motion stage. Not an entry point; design owns the workflow. The whole motion job in one skill. Name an effect you cannot place. Decide whether to animate it. Build the animation. Review existing motion. Audit a screen for motion. Use when asked to animate something, add micro-interactions, make a UI feel alive, or review or improve the animations. Use it to find what could move or to name an effect you want ("what is it called when..."). Replaces the old animation family (animate, emil-design-eng, review-animations, improve-animations, find-animation-opportunities, animation-vocabulary, apple-design) as a single owned skill. house-style's "Micro-animations" section is the law. This file is the process.
---

# Motion

One job, four phases. Run only the phase the request matches, in this
order: name it, decide, build, review. Auditing a whole codebase is the
review phase applied at scale. If the work already exists, review beats
rebuild.

## The rules that never bend

- Fast, physical, quiet, purposeful.
- State lands first. Nobody waits on a spring.
- Animate `transform` and `opacity` only. Layout animations stutter.
- Nothing loops forever. A pulse that never stops is a design with
  nothing to say.
- `prefers-reduced-motion: reduce` means instant state changes. No
  springs, no entrances, no parallax.
- This skill wins over any synced skill that talks about animation.
  house-style wins over both.
- **One motion per event** — Only the element carrying the change animates.
  The rest update instantly. Two springs at once read as glitch.
- **Micro-interactions communicate "what happened?"** — If motion doesn't
  communicate state, hierarchy, or action, it's decorative and should be
  removed, not kept for "polish."

> **Related skills:** [`pick-ui-library`](../pick-ui-library/SKILL.md) for motion library recommendations (motion.dev, GSAP). [`design`](../design/SKILL.md) for the full UI process where motion is one phase. Load `house-style` + this skill for motion work; add `design` when motion is part of a broader UI task.

> **Reference:** [transitions.dev](http://transitions.dev) — curated collection of copy-paste CSS transitions & micro-interactions. Use for inspiration and ready-made snippets that follow the rules above.

> **Connected in pipeline:** Motion is Phase 2c. design selects motion patterns during build; impeccable detects anti-patterns in real-time; verify gate checks motion at breakpoints and reduced motion.

## Motion Patterns Cookbook

A catalog of 10 purposeful micro-interactions, grouped by function. Select
exactly one pattern per interaction event; never stack multiple spring-driven
effects on the same element.

### Category A: Tactile Feedback

The user needs to feel that their action registered. Feedback is immediate,
physical, and quiet.

| Pattern | Implementation | Use Case | Anti-Pattern |
|---|---|---|---|
| **1. scale from 0.97** | `transform: scale(0.97)` on mousedown, spring return `cubic-bezier(0.16, 1, 0.3, 1)` 150ms max | Buttons, links, tappable areas | Scaling >150ms feels slow; scaling both up+down reads as glitch |
| **2. press feedback** | `transform: scale(0.97)` + brief color deepen 0.2s, instant return | Form submit CTAs, primary actions | Color change >300ms without reason; no return to original state |

### Category B: Spatial Movement

The user needs to understand position change. Movement is directional, smooth,
and respects spatial continuity.

| Pattern | Implementation | Use Case | Anti-Pattern |
|---|---|---|---|
| **3. directional slides** | `transform: translateX()` or `translateY()` based on swipe vector; `swipeDirections` override; 200-400ms | Image carousel, drawer navigation, tab switching | Slide direction opposite to swipe; slide distance unrelated to gesture |
| **4. smooth height:auto** | `transition: height 300ms ease-out` with `overflow: hidden`; height: 0 → target height | Expandable cards, accordions, toggle panels | `height: auto` without explicit transition; using `max-height` without reason |

### Category C: State Communication

The user needs to know "what happened?" after an action. Communication is
clear, brief, and hierarchical.

| Pattern | Implementation | Use Case | Anti-Pattern |
|---|---|---|---|
| **5. shake on error** | `transform: translateX(-10px) translateX(10px) translateX(-5px) → 0` + fade 200ms; **no audio, no haptic** (per rule) | Form validation error, destructive action failure | Shake >200ms; adding audio/haptic (reads as alarm, not feedback) |
| **6. transform, not left** | Animate `transform: translateX()/translateY()/scale/` never `left`/`top`/`margin`/`padding` | Any UI position change | Animating `left`, `top`, `margin`, `padding` — triggers layout thrash |

### Category D: Physical Interactions

The user expects physics-consistent response. Springs are natural; easing curves
are reserved for non-feedback transitions.

| Pattern | Implementation | Use Case | Anti-Pattern |
|---|---|---|---|
| **7. velocity spring** | Spring tension based on drag velocity: fast drag = stiffer spring; `stiffness: 400, damping: 30`; coast to rest | Drag-to-reorder, photo crop resize, carousel swipe | Fixed spring regardless of gesture speed; spring that never settles |
| **8. rubber banding** | Edge bounce with overshoot, then settle; `overscroll-behavior: contain` custom spring back; "banned by default" | Scroll past end of list, image grid edge, carousel boundary | Rubber banding on every scroll; rubber banding that doesn't settle; using without justification |

### Category E: Environmental Interactions

The user is aware of the broader context. Interactions respect the page, other
elements, and user preferences.

| Pattern | Implementation | Use Case | Anti-Pattern |
|---|---|---|---|
| **9. instant theme switch** | CSS variable swap on `:root[data-theme]`; 0.3s fade transition on non-interactive elements only | Light/dark mode toggle, system preference sync | `filter: invert()` — inverts everything including images/text; non-zero transition on interactive theme toggle |
| **10. tooltip skip delay** | `mousenter` → setTimeout 300ms; `mouseleave` → clearTimeout; never on keyboard focus | Hover rich text, image captions, sparse UI | Tooltip on every mousemove; tooltip delay <150ms (feels broken); tooltip on keyboard-triggered focus |

---

## Decide (before writing any code)

Ask in order. The first no stops the work.

1. What changed? If the interaction changed nothing visible, there is
   nothing to animate.
2. How often? Rare moments (monthly, first visit) can carry motion.
   Daily interactions get subtle and fast. Anything used hundreds of
   times a day gets none. Keyboard-initiated actions never animate.
3. **One motion per event.** Pick the element that carries the change. The
   rest update instantly. Two springs at once read as glitch.
4. Does this micro-interaction communicate "what happened?" If not, remove it.
   Hover = 1 layer. Click = 2 layers (visual + audio). Destructive = 3
   layers (visual + audio + haptic) — **haptic forbidden** per constraint.
5. Cut anything decorative: scroll-jacking, parallax, staggered entrances
   on every load, confetti, idle pulses. Purple slop that moves. Say no
   and go calmer.

## Build

Decide in this order.

1. **Property.** `transform` and `opacity`. Exceptions need a reason.
2. **Curve.** Springs by default for anything interactive. `ease-out`
   (`cubic-bezier(0.16, 1, 0.3, 1)`) for things arriving, a sharper
   curve for things leaving. `ease-in-out` is the elevator: it does not
   belong. When Tailwind's curves cannot do the feel, raw CSS is fine:
   in motion, the curve is the design.
3. **Duration.** 200ms in, 150ms out, hover under 150ms, press feedback
   under 100ms. Over 300ms needs a reason and a storyboard.
4. **Scale.** Matched to the element. A checkbox does not slide. A card
   does. Small element, small motion.
5. **Interruption.** Animations yield to the next input. Use CSS
   transitions (they retarget) over keyframes (they queue). Click three
   times fast: the third press lands the state instantly.
6. **Exit.** Whatever enters animated leaves animated. Exits are faster
   and quieter than entrances.
7. **Reduced motion.** Every animation also ships without it: the state
   change is instant when the user asks for less.
8. **One motion per event.** Only the element carrying the change
   animates. Rest update instantly.

Crib sheet for the common jobs (from the cookbook):

- **Press:** scale 0.97 on press, spring back on release, under 150ms.
  - Visual: `transform: scale(0.97)` + `transition: transform 150ms cubic-bezier(0.16, 1, 0.3, 1)`
- **Toggle:** thumb springs along the track, 200ms.
  - Visual: `transform: translateX(calc(var(--track-width) * 0.5))` + spring
- **Directional slide:** swipe vector → `transform: translateX(var(--swipe-distance))`; 200-400ms
- **Expanding card:** shared-element transition, image re-frames, 250ms.
  - Visual: shared element transition + image reframe
- **Smooth height:auto:** `height: transition: height 300ms ease-out`; `overflow: hidden`
- **Shake on error:** `transform: translateX(-10px) translateX(10px) translateX(-5px) → 0` + fade 200ms
- **Velocity spring:** `transition: transform 200ms spring` with stiffness/damping based on drag velocity
- **Rubber banding:** Custom spring animation on edge bounce; `overscroll-behavior: contain`; settle to rest
- **Instant theme switch:** CSS variable swap on `:root[data-theme="dark"]`; 0.3s fade on non-interactive only
- **Tooltip skip delay:** setTimeout 300ms on mouseenter; clearTimeout on mouseleave

### Micro-interaction layers catalog (updated)

| Action | Visual Layer | Audio Layer | Haptic Layer | When |
|---|---|---|---|---|
| Press feedback | Scale 0.97 → 1, spring | Click pop | **Forbidden** | Buttons, links, interactive elements |
| Hover highlight | Scale + color on target, dim others | None | None | Cards, list items, rows — exploration, not commitment |
| Focus ring | 2px solid primary, offset | None | None | Inputs, buttons, keyboard navigation |
| Loading skeleton | Shimmer animate, stops on load | None | None | Async content — never loop after load |
| Success state | Fade + slide up | **Forbidden** | None | Form submission, action completion |
| Error state | Shake + fade | **Forbidden** | None | Form error, destructive action |
| Toggle switch | Thumb spring along track | **Forbidden** | Vibrate 5ms | Toggles, on/off controls |
| Pagination wraparound | Fade + slide carousel | None | None | Carousels, paginated lists |
| Staggered entrance | Fade + translate per child | None | None | Page load, modal open — max 3s total |
| Active card highlight | Grow + blur others | None | None | Feature cards, testimonials |
| Focus trap exit | Instant Escape dismissal | None | None | Modals, drawers, popovers |
| Theme toggle | Smooth 0.3s fade, remember preference | **Forbidden** | None | Light/dark mode switch |
| Velocity spring | Spring based on drag velocity | None | None | Drag interactions, resize |
| Rubber banding | Edge bounce + settle | None | None | Scroll past edge, grid boundary |
| Instant theme switch | CSS var swap | **Forbidden** | None | System preference sync |
| Tooltip skip delay | 300ms delay on hover | **Forbidden** | None | Hover rich text, captions |

## Review (a piece of work)

Default to flagging. Approve only what passes review. Check in this order:

1. Purpose: does it answer "what happened?" If not, flag for removal.
2. Speed: it passes unnoticed. If you noticed it, it is slow.
3. Physics: spring feel, no `ease-in-out`, no `linear` outside progress bars.
4. Quiet: one motion per event, nothing loops, nothing announces itself.
5. Interruption: nothing queues, nothing waits.
6. Exits: present, faster than entrances.
7. Reduced motion: implemented, not just mentioned. State change is instant.
8. Properties: `transform` and `opacity` only. Anything else is a flag and needs a reason.
9. One motion per event. Only the element carrying the change animates.
10. **No audio or haptic** unless the action is explicitly designed for it and approved.

Each flag lists: what, where, why, and the exact value that replaces it.

## Audit (a codebase or a screen)

Read-only. Survey everything that moves, then hand back:

1. Places that animate but must not, each with the reason.
2. Places that must animate but do not, only where a user would wait or wonder.
3. For every yes: the exact motion another agent can implement without asking (property, curve, duration, interruption, exit).
4. Priority order: fix what feels broken first, then what feels flat.

Reject loudly: decorative, looped, scroll-jacked. They do not get
motion, they get removal.

## Origin

Merged from the seven-skill animation family (emil-design-eng, animate,
review-animations, improve-animations, find-animation-opportunities,
animation-vocabulary, apple-design). It was one job split into seven
voices of the same skill. They are gone by choice and their folders do
not come back on sync.