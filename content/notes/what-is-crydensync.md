---
title: "What CrydenSync is"
slug: "what-is-crydensync"
category: "Overview"
excerpt: "The one-minute version: what it does, who it is for and the three rules behind it."
order: 1
published: true
---

## In one line

CrydenSync is the difference between renting your login system from a stranger's servers and owning it yourself.

## The problem

Every app needs to answer "is this really you?" when someone logs in. Most teams either rebuild that from scratch and get small details wrong, or rent it from a hosted provider that then holds the keys to every user account.

## What CrydenSync does instead

It is the same kind of login system, but it runs on your own servers, against your own database. You hold the keys and nobody else does.

It covers what people expect today:

- Passwords, plus passkeys (fingerprint or face unlock) as a second factor
- Authenticator-app codes and one-tap email links
- Sign in with Google, GitHub, Microsoft, Discord, GitLab or Apple
- Alerts when an account looks like it is under attack
- An admin command line for your team to manage it all

## Three rules

1. **Own your users.** Users and their identity data stay in your database.
2. **No hidden communication.** No telemetry and no undisclosed reporting.
3. **Humans stay in control.** AI can explain and recommend. Sensitive actions need a person to approve them.

## Who it fits today

Go teams that want embeddable auth, self-hosters who want full control of user data, and anyone who wants out of the "which hosted auth vendor do I trust" decision.

Source of truth: [github.com/crydensync](https://github.com/crydensync).
