---
title: "edupymac: bringing EduPython to the Mac"
date: 2026-12-05
excerpt: "EduPython, the Python IDE used in French lycées, only runs on Windows and is no longer developed. I'm rewriting it as a native macOS app, with Claude Code agents working in parallel."
tags: ["Python", "macOS", "Claude Code"]
---

![edupymac: the editor, the Python console and the EduPython toolbar](./screenshot.png)
*edupymac 0.2.0 on macOS: the editor, the console and the toolbar, laid out like EduPython.*

**EduPython** is the Python IDE used in French lycées (high schools). It is PyScripter, Python and a set of preinstalled libraries in one package: you open it and you code, with nothing to configure. I like it for exactly that reason. The catch: it only runs on Windows. Version 3.14 (2024) was announced as the last one, and the official answer for Mac users was "use Wine".

So I'm writing **edupymac**, a native macOS rewrite. It's a personal project and a work in progress: the current release is 0.2.0, and I'm working towards 1.0.

### The goal: the same window

I don't want an "inspired by" editor. A student on a Mac should see the same window as the rest of the class: same layout, same toolbar, same icons, same French menus. Only two things follow macOS: the menus live in the Mac menu bar, and the theme follows light/dark mode. It runs natively on Apple silicon.

### What's inside

* **Editor:** Python syntax colouring, completion as you type (jedi), signature hints, code folding, find and replace.
* **Run and debug:** student code runs in a **separate Python process**, so a crashing or looping program doesn't take the IDE down. The step debugger is built on `bdb`: breakpoints, call stack, variables and watches.
* **Python console** with history and completion.
* **Bundled libraries:** `lycee`, numpy, matplotlib, scipy, sympy, pandas, Pillow, turtle, scikit-learn, OpenCV, pygame, folium, PyOpenGL, pyserial, MySQL Connector.
* **Tools menu:** launchers for DB Browser for SQLite and Jupyter.

The stack is Python 3.13, PyQt6 and QScintilla. It's packaged with Briefcase as a DMG, **ad-hoc signed** and not notarized by Apple, so the first launch needs a manual "Open anyway" in System Settings. The README explains how.

### Built with Claude Code agents

I'm the only developer. To go faster, I work with Claude Code agents in parallel: a **leader** agent plugs the modules together and owns the shared files, and **worker** agents each build one module in their own git worktree, one pull request per module. CI has to pass before anything lands on `main`. The interface of every module is written down in a contract file, so the pieces fit when they meet.

### Download and licence

* Download: [latest release](https://github.com/William1307/edupymac/releases/latest) (needs a Mac with Apple silicon).
* Source: [github.com/William1307/edupymac](https://github.com/William1307/edupymac), licensed GPL-3.0-or-later.

edupymac is **not affiliated** with EduPython (Vincent Maille) or PyScripter. It's an independent rewrite for people who like the original and want it on a Mac.
