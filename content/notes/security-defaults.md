---
title: "Security defaults"
slug: "security-defaults"
category: "Design"
excerpt: "What the engine does for you without being asked."
order: 7
published: true
---

The goal is that a team using CrydenSync without reading every detail still ends up secure.

## Passwords

- Hashed with bcrypt by default, with Argon2id available through config
- Hashes upgrade automatically on login when you change algorithm
- Passwords are limited to 72 bytes, and a password policy can only tighten the defaults

## Tokens

- Access tokens are short-lived JWTs, checked by signature alone with no database lookup
- Refresh tokens are random, stored only as SHA-256 hashes, and rotate on every use
- If an old refresh token is used again, the whole session family is revoked

## Login

- A wrong password and an unknown email return the identical error and take the same time, so an attacker cannot learn which emails have accounts
- Lockout is stored in the database: 5 failed attempts locks for 15 minutes by default
- Rate limiting applies per user and per IP

## Secrets

- TOTP secrets are encrypted with AES-GCM, using a separate `EncryptionKey`, because they must be readable to check a code
- Recovery codes and API keys are stored only as hashes and shown once

## Detection

Anomaly and credential-stuffing detection are off by default and report-only. They flag things like a new IP, a new device or one IP failing across many accounts, and leave the decision to you.
