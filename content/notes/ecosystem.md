---
title: "The ecosystem"
slug: "ecosystem"
category: "Overview"
excerpt: "Eight pieces, one job. Which one to pick and how they connect."
order: 2
published: true
---

CrydenSync is a small family of tools that all do one job in different shapes. Pick the layer that fits your stack.

| Piece | What it is | Who it is for |
| --- | --- | --- |
| Cryden | The Go authentication engine | Go developers embedding it directly |
| CSAG | A self-hosted HTTP API over the engine | Any language, or Go teams that want REST |
| JS/TS SDK | A client for the HTTP API | Frontend and Node developers |
| Python SDK | A Python client, in progress and run locally | Python developers |
| CSAX | The admin command line | Operators running a deployment |
| CSAX+ | A graphical admin, in progress and run locally | Teams that prefer a dashboard |
| Typebook | A demo notes app | Anyone who wants to see it working |
| Docs | Guides and API reference | Everyone |

## How the pieces connect

```text
Your Go app       --imports-->  cryden
Any other app     --HTTP----->  csag  --imports-->  cryden
Your frontend     --uses----->  sdk-js  --HTTP-->  csag
Operators         --run------>  csax  -->  database, or csag
```

## A simple way to remember it

- **Cryden** is the vault and the guard on the door.
- **CSAG** is a phone line into the vault for every other language.
- **The SDK** is the phone already wired into your product.
- **CSAX** is how you run the building day to day.

Each piece lives in its own repository because they change for different reasons and at different speeds.
