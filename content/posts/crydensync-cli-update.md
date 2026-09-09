---
title: "CrydenSync CLI now supports scripted setup"
slug: "crydensync-cli-update"
date: "2026-07-02"
author: "Raymond Nicholas"
tags: ["crydensync", "cli", "release"]
image: null
excerpt: "The CLI can now run through a full local setup non-interactively, mainly for CI environments."
published: true
featured: true
project: "CrydenSync"
---

Small but overdue update to the CrydenSync CLI: `crydensync init` now accepts a config file so the whole setup flow can run non-interactively.

```bash
crydensync init --config ./crydensync.config.json
```

This mattered more than I expected. A few people using CrydenSync in CI pipelines were writing their own wrapper scripts to answer the interactive prompts programmatically, which is exactly the kind of workaround that means the tool is missing something obvious.

Documentation for the config file format is up on the docs site now. If you were one of the people scripting around the interactive prompts, I'd genuinely like to hear whether this covers your case.

#crydensync #cli
