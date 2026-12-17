---
name: diagnosing-bugs
description: Disciplined diagnosis loop for hard bugs and performance regressions. Use when the user says "diagnose", "debug this", "why is this broken", "flaky", "slow", "regression", or reports failing/throwing/wrong behavior.
---

# Diagnosing Bugs

A discipline for hard bugs. Skip a phase only when you can justify it.

## Redact

Redact every secret before showing commands, outputs, or artifacts. Use `<REDACTED>`. Keep credentials in env vars, not in logs you paste.

## Phase 1: Build a feedback loop

This is the skill. A tight pass/fail signal for this bug makes the fix findable. Without it, guessing wastes time.

Try in this order:
1. Failing test at the narrowest seam (unit, integration, e2e).
2. Scripted repro (curl, CLI, fixture) with expected vs actual.
3. Headless browser/script that reproduces the UI or network issue.
4. Replay a captured request/payload/event through the code path.
5. Minimal throwaway harness with mocked deps.
6. Property/fuzz loop for "sometimes wrong" bugs.
7. Bisection harness across commits/versions/configs.
8. Differential run (old vs new, config A vs B).
9. Manual HITL loop only as last resort, but keep it structured.

Tighten the loop until one command or test goes red on this bug and green when fixed.

## Phase 2: Minimize

Reduce to the smallest input, config, and code path that still fails. Remove noise.

## Phase 3: Read before you guess

Read the real code path, logs, stack, and data flow. Build a mental model. Check project glossary/ADRs if they exist.

## Phase 4: Hypothesize and instrument

State one hypothesis. Add the smallest instrumentation or assertion to prove or disprove it. Prefer evidence over intuition.

## Phase 5: Fix the root cause

Fix the cause, not the symptom. Keep the change small. Re-run the red loop until green.

## Phase 6: Lock it in

Add a focused regression test when practical. Run nearby checks. Report: repro, cause, fix, proof.
