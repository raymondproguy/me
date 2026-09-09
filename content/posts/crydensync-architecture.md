---
title: "Why CrydenSync is split into four pieces instead of one package"
slug: "crydensync-architecture"
date: "2026-05-20"
author: "Raymond Nicholas"
tags: ["crydensync", "architecture"]
image: null
excerpt: "A short explanation of why the engine, CLI, API, and demo app live separately, and what that has cost."
published: true
featured: false
project: "CrydenSync"
---

A question I get fairly often: why does CrydenSync ship as four separate pieces (engine, CLI, API, demo app) instead of one package?

The short answer is that they change for different reasons and at different speeds. The engine changes when the reconciliation logic changes. The CLI changes when the developer experience changes. Coupling them meant a docs typo in the CLI forced a version bump of code nobody using the engine directly cared about.

The honest cost: coordinating changes across four packages is slower than editing one file in one package. Releases take more thought. I still think it's the right tradeoff for a project meant to be used in different contexts, but it's not free.

#crydensync #architecture
