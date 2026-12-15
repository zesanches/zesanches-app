---
title: "Git Stash Manager: an interview about the extension that shows what you left in the stash"
date: "2026-12-15"
excerpt: "A conversation about Git Stash Manager, a VS Code extension that lists your stashes, shows each one's files and diff, and only touches Git after you confirm."
tags: ["VS Code", "Git", "TypeScript", "React", "Extensions"]
author: "José Sanches"
---

`git stash` is one of those commands everyone uses and almost nobody goes back to. You stash a half-done change, switch branches, deal with something else, and weeks later you find `stash@{0}`, `stash@{1}` and `stash@{2}` with no memory of what is in each one. Git Stash Manager came out of that annoyance. It is a VS Code extension that lists the repository's stashes and shows the changed files and the full diff of each one, without leaving the editor.

This interview covers how the extension was designed, why the first version could only read, and which decisions made it safe to let it change Git state.

**What is Git Stash Manager, in one sentence?**

A visual stash inspector inside VS Code. It helps you find and understand the stashes in a repository, including the ones that show up during a merge, pull or rebase, without opening the terminal.

**`git stash` has been around for years. Why build an extension?**

Because day to day, a stash behaves like a closed box. To find out what is inside, you run `git stash show`, then `--stat`, then `--patch`, and piece the picture together in your head. With five or six stashes, that turns into archaeology. I wanted to open a list, click an item and read the diff the same way I read a code review.

**How is the extension organized?**

In two parts that never mix. The *extension host* runs on Node inside VS Code: it runs Git, parses the output and uses the editor's APIs. The interface is a React *webview* that draws the list, the details and the diff. The two talk through messages whose types live in a single shared file. The interface asks "list the stashes" or "apply this one", and the host answers with data or an error.

**Why such a strict separation between Git and the interface?**

For safety and for testing. Git is never run from the webview. All the logic that talks to Git lives in the host, which keeps the sensitive part small and easy to test without bringing up any interface.

**The first version only read stashes. Why start there?**

Version 0.1.0 listed stashes with their reference, branch and message, showed the changed files, and rendered the diff in two modes: side by side (*Split*) and unified, similar to GitHub. Files can be collapsed. Above 400 lines a file opens collapsed, and above 4,000 the extension asks for confirmation before rendering, so the webview does not freeze.

Starting read-only was deliberate. A tool that changes your working tree has to earn trust first. If the first version never changes Git state, you can install it and use it without worry, and everything else was built on top of that.

**When it was time to change Git state, how did you handle safety?**

In two layers. The technical one: every Git command runs through `execFile`, with arguments passed as a list and no shell string involved. A stash message or a file name has no way to become a command. On top of that, every reference is checked against the `stash@{N}` format before it reaches Git.

The interaction layer: no action that changes state runs without confirmation. Applying a stash asks for confirmation. Deleting asks for a stronger one, in a modal dialog that says the action is permanent.

**What can you do with the extension today?**

Five actions, each tied to a Git command:

| Action | Command | What happens |
| --- | --- | --- |
| Apply | `git stash apply` | Applies the changes and keeps the stash. |
| Pop | `git stash pop` | Applies and removes the stash if there is no conflict. |
| New stash | `git stash push` | Creates a stash, with an optional message, untracked files, and an option to keep the index. |
| Drop | `git stash drop` | Deletes one stash. |
| Clear all | `git stash clear` | Deletes every stash. |

Apply and Pop ask for confirmation. Drop and Clear all are destructive, so they require the strong confirmation.

**Applying a stash is where conflicts show up. How does the extension handle that?**

That was one of the parts I enjoyed solving most. When `stash apply` hits a conflict, Git returns an error code, but the operation did not fail: the changes landed in the file with conflict markers, and on `pop` Git keeps the stash on purpose. Showing that as an error would make people think they had lost something.

So the extension separates three outcomes: applied cleanly, applied with a conflict, or blocked. A conflict produces a warning, the markers stay in the file and the stash is kept. A block, when Git says local changes would be overwritten and applies nothing, is shown as an error. The choice between conflict and block is made by a pure function that reads Git's output, which is why it has its own tests.

**What do the tests look like?**

There are 26 of them, in three files, running on Node's built-in test runner with TypeScript. One group tests the parsers: the output of `git stash list`, of `--stat`, and the conflict classifier. The other group, the one that gives me the most confidence, creates throwaway Git repositories, makes commits, creates stashes and runs the actions against real Git. That is how I can check that a conflicting `pop` keeps the stash and writes the markers, and that a blocked apply throws an error instead of being treated as a conflict.

**What is the stack?**

TypeScript on both ends. The interface uses React 18 with Vite, and the host is compiled with `tsc`. The webview uses VS Code's own theme variables, so the extension follows the user's light or dark theme and looks like part of the editor.

**What comes next?**

The project plan includes a sidebar panel, so your stashes are always at hand without running a command, and the option to create a branch from a stash. Before that, the next step is publishing to the VS Code extension marketplace.

**If you had to sum up the project?**

A tool that touches someone else's Git has to earn their trust. Running without a shell, validating references, keeping logic apart from the interface, treating a conflict as an outcome rather than a failure, confirming before deleting, and testing against real Git all serve the same goal: nothing happens to the user's code unless they asked for it.

*Git Stash Manager is at version 0.3.0 and is being prepared for release on the Visual Studio Marketplace.*
