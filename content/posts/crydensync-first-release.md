---
title: "First public release of CrydenSync"
slug: "crydensync-first-release"
date: "2024-11-20"
author: "Raymond Nicholas"
tags: ["crydensync", "release", "opensource"]
image: null
excerpt: "CrydenSync is now public. Here's what it does today, and what it doesn't do yet."
published: true
featured: false
project: "CrydenSync"
---

CrydenSync is now public. It's a synchronization engine for keeping application state consistent across multiple clients, along with a CLI for local development.

What it does today:

- Reconciles state between clients using a conflict resolution strategy tuned for last-write-wins scenarios
- Provides a CLI for local development and testing
- Ships with a small demo app showing a real integration

What it doesn't do yet:

- Custom conflict resolution strategies beyond the built-in default
- Managed hosting. You run the API layer yourself for now

If you try it and something breaks, opening an issue is genuinely the most useful thing you can do for the project right now.

#crydensync #opensource #release
