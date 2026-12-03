---
title: "Design decisions"
slug: "design-decisions"
category: "Design"
excerpt: "Why it works the way it does, in short question and answer form."
order: 8
published: true
---

## Why will it not start without a JWT secret?

Version one shipped with a hardcoded fallback secret. An error at startup beats a silent vulnerability at runtime, so version two refuses to start without one.

## Why is there no hosted "CrydenSync Cloud"?

The whole idea is that you own your users. A hosted multi-tenant service would put their data on someone else's infrastructure, which is the lock-in this project exists to avoid. Self-hosted is the point, not a limitation.

## Why do wrong password and no such account give the same error?

If they differed, an attacker could find out which emails have accounts just by reading the error message.

## Why does verifying a token not hit the database?

Access tokens are JWTs, so verifying one is pure cryptography. The trade-off is that they are short-lived.

## Why does confirming an email change need no login?

You click that link from your inbox, where there is no active session. The token is long, random, single-use and expiring, which is the same pattern password-reset emails use.

## Why does the engine know nothing about HTTP?

So it can sit under a CLI, an HTTP API, gRPC or a desktop app without assuming how it is called.

## Why will the AI features never act on their own?

A false positive that locks out a real user, or one an attacker triggers on purpose, is worse than a slower response. AI surfaces findings and a human decides, every time.
