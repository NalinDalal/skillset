---
name: ui
description: The single entry point for UI engineering. Describe the UI work you want done in natural language — /ui figures out the process, coordinates the specialist skills, and delivers a verified result. No need to specify build, redesign, component, polish or verify modes.
---
# /ui: Your Autonomous UI Engineer

`/ui` is your autonomous UI engineer. Describe the UI work you want done in natural language, and it will understand the task, inspect the existing project, coordinate the relevant specialist skills, and deliver a verified result.

You do not need to specify `build`, `redesign`, `component`, `polish` or `verify` modes. Natural language is sufficient.

## How It Works

### 1. Understand the Request
`/ui` parses your request, identifies the task type (redesign, fix, addition, review, etc.), and inspects the existing project — framework, components, conventions, constraints, and any `.ui-context.json` from previous sessions.

### 2. Bring in Relevant Expertise
It loads only the specialist skills needed for the task:
- **Refero Design** — reference research and visual direction (when new direction needed)
- **Design Styles** — aesthetic selection and do/don't rules
- **Typography Picker** — type scale and font wiring (when type decisions needed)
- **Theme Picker** → **House Style** → token architecture and visual consistency
- **Anti-Vibecode** — generic pattern detection and avoidance (when UI polish needed)
- **Motion** → interaction and animation patterns (when animations/interactions requested)
- **Impeccable** → real-time detection and polish (always active)
- **Launch Readiness** — final checks (when appropriate)

It coordinates these skills so you don't have to invoke them yourself.

### 3. Make Design Decisions
`/ui` researches references, establishes visual direction, typography, colors, surfaces, layout and interaction principles. It avoids repeatedly asking you to approve ordinary design decisions. Ask only when a genuinely important product decision is unclear.

### 4. Implement the Design
It edits files, builds components, adds interactions, handles responsive layouts and preserves existing functionality. Uses tokens from the theme system, motion patterns from the motion skill, and anti-vibecode guards throughout.

### 5. Review and Improve (Iterative)
**This is the key difference from a fixed checklist:** If verification finds problems, `/ui` goes back, fixes them and verifies again. It does not stop at the end of a phase and declare completion.

`Impeccable` and **Anti-Vibecode** inspect the implementation. **Motion** checks interaction quality. The system fixes identified problems rather than simply reporting them.

### 6. Verify the Result
Runs relevant checks: responsive layouts, light/dark themes, accessibility, reduced motion, micro-interaction behavior, console errors. Evidence is captured — not just asserted.

### 7. Report Completion
Tells you what changed, which files were modified, what was tested, what passed and what remains unresolved. May suggest follow-up work.

## Task Examples

| You Type | `/ui` Does |
|---|---|
| `/ui` | Asks what UI work you want done |
| `/ui Build an analytics dashboard` | Designs and builds a complete dashboard |
| `/ui Redesign the sidebar` | Studies the existing sidebar and improves it |
| `/ui Fix the mobile layout` | Investigates and fixes the mobile layout |
| `/ui Make this feel more premium` | Reviews and improves visual quality |
| `/ui Review this page` | Audits it and reports issues |
| `/ui Add better interactions` | Uses motion and interaction expertise |
| `/ui Make the login form accessible` | Fixes accessibility issues on the form |

## Specialist Skills (Under the Hood)

These skills remain independently usable but are coordinated automatically by `/ui`:

| Skill | When Loaded by `/ui` |
|---|---|
| `refero-design` | When visual direction research is needed |
| `design-styles` | When aesthetic selection/locking is needed |
| `typography-picker` | When type scale/font decisions needed |
| `ui-theme-picker` + `house-style` | Always — visual consistency and token architecture |
| `anti-vibecode` | When generic pattern detection is needed |
| `motion` | When animations or micro-interactions requested |
| `impeccable` | Always — polish and detection active |
| `launch-polish`/`launch-conversion`/`site-launch-readiness` | When appropriate for the task scope |

**Rule:** `/ui` loads only the skills needed for the task. It does not invoke skills that are irrelevant.

## Iterative Workflow

The workflow is **not** a fixed sequence of phases. It is adaptive:

1. **Inspect** — Understand the project, the task, the existing code
2. **Design** — Make necessary design decisions (research, style, type, theme)
3. **Build** — Implement the changes in the code
4. **Review** — Impeccable + Anti-Vibecode inspect; problems are fixed
5. **Verify** — Run checks; if issues found, go back to Design/Build
6. **Report** — What changed, what passed, what remains

**If verification finds a broken mobile layout**, `/ui` goes back, fixes it and verifies again. It does not declare completion at the end of a fixed phase.

**If a simple button hover fix is requested**, `/ui` does not launch Refero, choose a new typography system, redesign the theme and run launch-readiness. It fixes the button and verifies the change.

## What `/ui` Does Not Do

- **Do not** require you to specify modes (`build`, `redesign`, `component`, `polish`, `verify`)
- **Do not** run every skill on every task — only the relevant ones
- **Do not** stop reviewing when a phase ends — iterate until verified
- **Do not** make important product decisions without asking when unclear
- **Do not** fabricate decisions or claim phases were completed without evidence

## `/ui` in Practice

### Example 1 — Simple Fix
```
User: /ui Fix the button hover state to use scale feedback instead of color change
```
`/ui`:
- Inspects the button component
- Uses motion skill: selects "scale from 0.97" pattern from Tactile Feedback category
- Uses impeccable: ensures no layout-triggering animation, respects reduced motion
- Applies the scale(0.97) on mousedown, spring return
- Verifies at relevant viewports with reduced motion
- Reports: "Button hover now uses scale feedback. Verified at 375px and 1440px with reduced motion enabled."

### Example 2 — Dashboard Redesign
```
User: /ui Redesign the Nerdbot dashboard. Make it feel like a premium AI operating platform.
```
`/ui`:
- Inspects existing dashboard, framework, conventions
- Loads Refero Design: research premium AI operating platform references
- Loads Design Styles: selects appropriate aesthetic, locks do/don't rules
- Loads Typography Picker: establishes type scale suitable for AI platform
- Loads Theme Picker + House Style: sets up premium token architecture (one accent, whitespace, etc.)
- Loads Anti-Vibecode: ensures no generic AI template patterns
- Loads Motion: selects appropriate micro-interactions from Physical/Environmental categories
- Implements the redesign across the dashboard
- Reviews with Impeccable + Anti-Vibecode
- Verifies at 7 viewports, light/dark, reduced motion
- Reports completion with change summary and `.ui-context.json`

### Example 3 — Accessibility Fix
```
User: /ui Make this form accessible
```
`/ui`:
- Inspects the form
- Identifies accessibility gaps
- Fixes labels, focus order, contrast, ARIA patterns
- Verifies with reduced motion, keyboard navigation
- Reports issues fixed and any remaining

## Persistent Context

A `.ui-context.json` file is maintained in the project root across sessions. It tracks:

- Last aesthetic/visual direction
- Reference sources
- Type scale decisions
- Theme token configuration
- Motion conventions used
- Completed task types and outcomes
- Files modified in the last session
- Outstanding issues from last verification

**Decisions are reused** unless the task explicitly requires changing them. The context enables iterative work across sessions without repeating decisions.

## Anti-Conflicts

- **House-style (law) always wins** on conflicts — it is the non-negotiable quality floor
- **No skill works in isolation** — they form an adaptive pipeline based on task needs
- **If `/ui` invokes a specialist skill directly** (e.g., you run `/motion` yourself), it runs fully independent of `/ui`
- **`/ui` coordinates; it does not replace** direct skill invocation when you want full control

## Failure Handling

If any step fails or finds issues:

1. **Report exactly what failed and why** (with evidence: capture, dom, code)
2. **Fix the failure** before proceeding
3. **Iterate** — go back to design/build as needed
3. **Maximum 2 rounds** of polish/verify before surface-level findings are reported
4. **Never ship a screen that fails verification** — say exactly what fails and why

## Output Standard

Every `/ui` deliverable includes:

1. **Real component**: production-ready, not a demo
2. **TypeScript**: strict where applicable, discriminated unions for variants
3. **Tailwind**: component-based, tokens first, raw CSS only when needed
4. **Motion**: spring curves, reduced-motion, exits, state lands first (if applicable)
5. **Accessibility**: keyboard, ARIA, focus, contrast (if applicable)
6. **Dark mode**: `theme="system"` wired with CSS variables (if applicable)
7. **Evidence**: captures, dom snapshots, test outputs for what was verified
8. **Context card**: `.ui-context.json` with aesthetic, references, type-scale, theme-tokens, motion conventions, outstanding issues

**Default scope:** Task-appropriate. A button fix gets targeted verification. A dashboard redesign gets full viewport/theme/reduced-motion verification.

---

*This skill was redesigned to be an autonomous UI engineer, not a checklist runner. The phases remain as organizational tools in the documentation, but the user experience is natural-language-driven.*

---
*Previously: explicit build/redesign/component/polish/verify modes.
Now: describe what you want in natural language, /ui figures out the process.*