---
name: file-pr
description: File a concise, reviewable pull request. Use when the user says "file a PR", "open a PR", "create a PR", "push for review", or wants a ready-to-review PR description.
---

# File PR

File a PR that leads with the problem and the fix. Keep it short.

## Process

1. **Check state.** On default branch, create a branch. If changes are unrelated, split them. Do not stage or revert changes you did not make.
2. **Verify.** Run the checks that fit the change. Use `.github/workflows` as the source of truth for CI. If you did not run a check, say so.
3. **Review the diff.** Read the full diff and commit list. Drop debug code, temp files, and accidental lockfile churn.
4. **Push.** Commit with a clear message and push the branch.
5. **Open or update PR.** Use `gh pr create` (or `gh pr edit` if one exists). 
6. **Report.** Return the PR URL.

## PR body

- Keep it tight (aim under ~150 words).
- Start with the problem/bug.
- Explain the fix in plain product terms.
- Include a short `Verification` note (tests run, or `not run` with reason).
- If UI changed, attach screenshots.
- Do not dump a file inventory unless it is needed for review.

Use the `leaving-pr-comments` skill when posting PR comments.
