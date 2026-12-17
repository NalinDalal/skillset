---
name: correct
description: Turn repeated agent mistakes into durable guardrails. Use when the user says "correct this pattern", "stop this from happening again", "make this mistake impossible", or after repeated review corrections.
disable-model-invocation: true
---

# Correct

When the same mistake keeps happening, change the repo so the next agent cannot make it.

Assume future contributors see only local files and copy nearby patterns.

## Find the mistake class

Read recent commits, reviews, reverts, and agent docs. Group repeated mistakes into classes. A class counts when it happened twice (or is high-risk).

## Fix at the highest level that works

1. **Architecture** - one owner, one supported way; delete bad paths.
2. **Types** - make bad states unrepresentable.
3. **Lint/CI** - fail with a message that names the right fix.
4. **Tests** - lock behavior; delete brittle tests that miss the bug.
5. **Docs/agent rules** - last, for judgment calls only.

## Prove and record

- Fix the most frequent class now, one commit each.
- Prove the new guard fails on a real past mistake.
- Run the same check locally and in CI.
- Keep a small rule table in agent docs: rule -> enforcement. Drop rules once impossible.

## Reply

Report: class, evidence, chosen level, why higher level was not used, and proof.
