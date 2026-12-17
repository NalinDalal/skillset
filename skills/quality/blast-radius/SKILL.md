---
name: blast-radius
description: Find what a change could break beyond the diff and prove the key safety fact by running code. Use when the user asks "blast radius", "what could this break", "is this safe", "who else is affected", or wants risk analysis before merge.
disable-model-invocation: true
---

# Blast Radius

Find what a change breaks somewhere else, before it ships. Listing callers is not enough. Prove the one fact the safety depends on.

## Confidence ladder

For each safety-critical fact, say how far you got:
1. Claimed (weak).
2. Pointed at code (`file:line` or library source).
3. Argued the bad case cannot happen.
4. Ran real code that fails loud if wrong.
5. Reproduced in the running app.

Aim for step 4 when cheap.

## Steps

1. **Read the change.** Diff, symbols, behavior change (including implicit behavior).
2. **Find the one safety fact.** The single fact that makes the change safe.
3. **Look past grep.** Check library source/version/patches, timing/lifecycle, wire formats, schemas, flags, cross-language consumers, and downstream hops.
4. **Be honest about risk.** For each real risk: how it breaks, `file:line`, likelihood, impact, and how to check. Keep "cleared" items separate.
5. **Prove it.** Run a small script/test against the real code path. Paste the result. If unproven, say unproven.
6. **For wide changes.** Use parallel reviewers/subagents if available and merge findings; do not paste raw dumps.

## Output

- **What changed** (including non-obvious behavior).
- **The safety fact** (confidence step + proof).
- **Risks** (confirmed, with evidence).
- **Cleared** (checked and why fine).
- **Before merge** (cheapest repro/check).
