---
title: "Git Stash Manager 0.3.0: create, drop and clear stashes without leaving the editor"
date: "2026-12-14"
excerpt: "Version 0.3.0 completes the stash cycle in VS Code: create, inspect, apply and delete. In this interview, what changed, why the selection resets, and what CI caught on its very first run."
tags: ["VS Code", "Git", "TypeScript", "CI", "Extensions"]
author: "José Sanches"
---

Git Stash Manager 0.3.0 came out on December 14, 2026. With it, the extension covers the whole life of a stash inside VS Code: create, inspect, apply and delete. The release also added continuous integration on GitHub Actions, which found a problem on its very first run.

This interview focuses on what changed and why. For the extension from the beginning, there is an introductory article on Git Stash Manager.

**Where was the extension before 0.3.0?**

It took two steps. Version 0.1.0, from July, was read-only: it listed stashes and showed the changed files and the diff, without changing anything in Git. Version 0.2.0, also from July, brought the first actions that touch the working tree, Apply and Pop, with confirmation and dedicated conflict handling. 0.2.0 also fixed an annoyance in workspaces with several folders: the extension showed a red error banner, repeated on every action, just to say it was using the first folder. Now that notice appears once, as an unobtrusive VS Code notification. First you could see, then apply. Creating and deleting were still missing.

**What is in 0.3.0?**

Three actions and CI:

- **New stash** (`git stash push`), in the panel toolbar, with an optional message and two options: include untracked files (`--include-untracked`) and keep staged changes in the working tree (`--keep-index`).
- **Drop** (`git stash drop`), in the details pane, to delete one stash.
- **Clear all** (`git stash clear`), in the toolbar, to delete every stash.
- A GitHub Actions pipeline that runs on every pull request and on every push to `main`.

**What changes for users?**

Before, the extension helped you understand and recover what you had stashed, but creating and cleaning up stashes still meant going to the terminal. Now you can stash a change, check what it contains and throw away what you no longer need from the same panel, without switching windows.

**Deleting a stash cannot be undone. How does the interface show that?**

Drop and Clear all require a strong confirmation. A modal dialog warns that the action is permanent, and the button says exactly what will happen. For one stash, the title asks "Delete stash@{0}?" and the button is "Delete". For all of them, the title includes the count, as in "Delete all 3 stashes?", and the button is "Delete all". Git only runs after the click. Apply and Pop keep the simpler confirmation, because they do not delete anything you cannot get back: Pop only removes the stash when it applies without conflicts.

**Why does the selection reset after creating or deleting a stash?**

Because those operations change the numbering. When you create a stash, it becomes `stash@{0}` and every other one moves up a position. When you delete `stash@{0}`, the old `stash@{1}` becomes `stash@{0}`. If the interface kept the selection, it could show the details of a reference that now points to a different stash. With the selection reset, you pick again from the updated list.

**How were the new actions tested?**

The same way as the earlier ones: integration tests that create throwaway Git repositories and run the actions against real Git. The project now has 26 tests in three files, and 10 of them are in the file that exercises the service that runs Git commands. They check, for example, that a stash created with a message shows up in the list with that message, and that Clear all leaves the list empty.

**What does CI check?**

Four steps, in order: type-checking, tests, build, and packaging the extension with `vsce`. If any of them fails, the pull request turns red and nothing reaches `main` until it is fixed.

**And what happened on the first run?**

It failed. The test script passed the file pattern in quotes, `"test/**/*.test.ts"`, leaving the glob for Node's test runner to expand. That feature only exists from Node 21 onward. In the development environment, on Node 22, the tests passed. On GitHub Actions, set up with Node 20, the pattern became a literal path, the runner reported it could not find `test/**/*.test.ts`, and the test step failed.

The fix was to drop the quotes and let the shell expand the pattern, which works on any version. Today the script is `node --import tsx --test test/*.test.ts`. It was the best possible demonstration of why CI is worth having: the first problem it caught was an environment difference that never showed up where the code was written.

**Can you install the extension from the marketplace yet?**

Not yet. 0.3.0 is the version headed to the VS Code extension marketplace, and the release is being prepared. Once it is out, the link will be on the home page of this portfolio.

**What comes after 0.3.0?**

The plan includes a sidebar panel, so your stashes are at hand without running a command, and the option to create a branch from a stash. Now that the create, view, apply and delete cycle is complete, those are next on the list.

*Git Stash Manager 0.3.0 supports VS Code 1.85 or later.*
