---
name: improve-codebase-architecture
description: Find shallow modules and design deepening refactors that improve testability and AI navigability. Use when the user asks to "improve architecture", "find refactor opportunities", "shallow modules", "deep modules", "make this codebase easier to change", or wants a codebase architecture review.
disable-model-invocation: true
---

# Improve Codebase Architecture

Surface architectural friction and propose deepening refactors: turn shallow modules into deep ones.

Use the `codebase-design` skill vocabulary (module, interface, depth, seam, adapter, leverage, locality). Read `GLOSSARY.md` and ADRs in the area if they exist. Do not re-litigate recorded decisions.

## Process

### 1. Explore

Scope first (YAGNI). Focus on hot spots: recent commits, the named pain point, or the files that keep changing. If no hot spot is clear, widen the scan.

Explore organically and note friction:
- Where understanding one concept requires bouncing between many small modules.
- Where modules are shallow (interface nearly as complex as implementation).
- Where pure functions were extracted for tests but real bugs live at call sites (low locality).
- Where coupled modules leak across seams.
- Where code is untested or hard to test through its interface.

Apply the deletion test: would deleting this concentrate complexity, or just move it?

### 2. Present candidates

Rank the best 3-5 opportunities. For each:
- **Cluster**: files/modules involved.
- **Why shallow**: the friction and the deletion-test result.
- **Deepening move**: the new interface, what it hides, and the seam.
- **Test surface**: how the new interface becomes easy to test.
- **Risk**: what could break and how to prove safety.

If the user wants a report, write a self-contained HTML report outside the repo temp area and give the absolute path.

### 3. Grill one

When the user picks one, stress-test it: callers, migration path, data ownership, failure modes, and the smallest safe first slice. Then implement only if asked.
