---
name: babysit-pr
description: Monitor a pull request through CI and review until it is ready. Use when the user says "babysit this PR", "watch the PR", "monitor CI", "fix review comments", or wants a PR pushed to green.
---

# Babysit PR

Stay on a PR until it is green and review-clean, or clearly blocked.

## Loop

1. **Check current state first.** Read PR status, checks, and new comments. Act before waiting.
2. **Prefer a native watcher.** If your harness has a PR watch/notify tool, use it. Otherwise poll with `gh pr view`, `gh pr checks`, and PR comments at a reasonable interval (no tight sleep loops).
3. **Handle only fresh feedback.** Ignore stale comments from before the latest push unless they are still unresolved and relevant.
4. **Verify before changing.** Reproduce or confirm each bot/human finding. Fix real issues; dismiss false positives with a short reason.
5. **Keep fixes small.** Re-run the relevant checks. Push only proven fixes.
6. **Rebase when needed.** If behind/conflicting with base, rebase/merge base as the repo expects, then re-verify.
7. **Stop condition.** Report ready when required checks are green, no blocking reviews remain, and branch is mergeable. If blocked, report the blocker and options.

## Guardrails

- Do not claim green without check evidence.
- Do not force-push unless the user asked or the workflow requires it; prefer `--force-with-lease`.
- Use `leaving-pr-comments` for any PR comment you post.
