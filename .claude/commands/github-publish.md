---
description: Show pending changes, review them, commit, push, and open a GitHub pull request
argument-hint: [optional commit message]
---

# GitHub Publish

Run this sequence in order for the current repo. Stop and ask the user instead of guessing wherever a step below says to.

## 1. Show pending changes
Run in parallel: `git status`, `git diff`, `git diff --staged`, and `git log --oneline -10` (to match this repo's existing commit-message style). Summarize what's changed in a couple of sentences before doing anything else.

## 2. Review the changes
Read through the diff for obvious problems — secrets/credentials, broken markup or syntax, leftover debug content, anything that contradicts this project's `CLAUDE.md`. This is a quick sanity check, not a full `/code-review` pass. If something looks seriously wrong, stop and flag it instead of continuing.

## 3. Make sure `gh` is ready
- Check with `command -v gh`. If it's missing, install it with `brew install gh`.
- Check `gh auth status`. If it's not authenticated, stop here and ask the user to run `gh auth login` themselves — don't attempt an automated interactive login.

## 4. Branch handling
- Check the current branch with `git branch --show-current`.
- If it's the repo's default branch (check `git remote show origin` or the `origin/HEAD` ref if unsure — for this repo it's `main`), create a new branch off it before committing, named descriptively from the change (kebab-case, e.g. `update-hero-background`), and switch to it.
- If already on a non-default branch, stay on it.

## 5. Stage and commit
- Stage relevant files individually — never a blind `git add -A` or `git add .`. Re-check `git status` after staging, and look closely at anything that might hold secrets before including it.
- Commit message: if `$ARGUMENTS` was given, use it as the message. Otherwise draft a concise 1–2 sentence message focused on *why*, matching this repo's existing style from step 1's `git log`.
- Add whatever attribution line this session's instructions currently specify for commits.

## 6. Push
Push the branch to `origin`, adding `-u` if it's a new branch.

## 7. Open the pull request
- Run `gh pr create` targeting the repo's default branch, with a short title and a bulleted body summarizing what changed and why.
- Add whatever attribution line this session's instructions currently specify for pull requests.
- Report the PR URL back to the user.

## Safety
- Never force-push.
- Never skip hooks (`--no-verify`) or amend an existing commit.
- If anything in steps 1–4 looks unexpected (unrelated files, a dirty state you didn't expect, missing auth), stop and ask rather than pushing ahead.
