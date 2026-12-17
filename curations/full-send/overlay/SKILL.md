---
name: full-send
description: Take a change from current state to a merge-ready or merged PR end to end. Use when the user says "full send", "land this", "take it to merge", or wants unattended PR completion.
---

# Full Send

Only run this autonomous flow when the user explicitly asks (for example "full send").

## Autonomy (when explicitly requested)

- Carry the task through implementation, proof, PR, CI/review, and merge.
- Rebase/update branch as needed. Use force-push only when required, with `--force-with-lease`.
- Run the checks needed to prove the change.

## Flow

1. **Finish the change.** Smallest correct fix. Create a branch if on default branch.
2. **Prove it.** Repro before/after when possible. Run relevant checks/tests. Keep temporary repros out unless they belong.
3. **Open PR.** Rebase on latest base, push, open/update a ready PR (`file-pr`).
4. **Babysit to green.** Use `babysit-pr` to handle CI/review until clean.
5. **Merge (if requested/allowed).** Merge with the repo's normal method when the merge gate passes. Never bypass protections.
6. **Report.** PR link, merge commit (if merged), proof, and key decisions.

## Merge gate

- Proof covers the diff.
- Required checks green; review feedback handled or explicitly dismissed with reason.
- No unresolved blocking human review.
- Branch up to date and mergeable.

## If blocked

Stop and ask with: PR link, blocker, options (recommended first). Decide everything else yourself.
