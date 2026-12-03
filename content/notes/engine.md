---
title: "Cryden, the engine"
slug: "engine"
category: "Engine"
excerpt: "The Go library: quickstart, storage options and what is built in."
order: 3
published: true
---

## Install

```bash
go get github.com/crydensync/cryden/v2
```

## Quickstart

The in-memory store needs no setup, so it is the fastest way to try it or to write tests.

```go
engine, err := cryden.New(cryden.Config{
	JWTSecret: os.Getenv("JWT_SECRET"),
	Users:     memory.NewUserStore(),
	Sessions:  memory.NewSessionStore(),
	Audit:     memory.NewAuditStore(),
})

user, err := cryden.SignUp(ctx, engine, "proguy@example.com", "Pass@2026", "1.2.3.4")
tokens, err := cryden.Login(ctx, engine, "proguy@example.com", "Pass@2026", "1.2.3.4", "some-user-agent")
userID, err := cryden.VerifyToken(engine, tokens.AccessToken)
```

## Storage

- **Memory** for tests and trying it out
- **Postgres**, version 13 or newer, using plain tables
- **SQLite**, a single file with no server to run

The engine code cannot tell which one it is using, because they implement the same interfaces.

## Built in

- Account lockout, 5 attempts per 15 minutes by default, stored in the database
- Email change with confirmation before it takes effect
- TOTP and passkeys under one login-pause flow, plus recovery codes
- Magic-link login for existing accounts
- OAuth login that returns an explicit conflict error rather than auto-linking to a password account
- Optional anomaly and credential-stuffing detection, report-only
- Extensible JWT claims, API keys, webhooks and a Redis rate limiter

## What the engine never does

It does not send email. You implement a small `EmailSender` interface with whatever provider you use, and the engine only hands you a raw token. It also never makes an outbound call on its own initiative.
