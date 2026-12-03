---
title: "CSAX, the admin CLI"
slug: "admin-cli"
category: "CLI"
excerpt: "The commands you will actually use, and the read-only rule for AI helpers."
order: 5
published: true
---

CSAX is for the people who run a CrydenSync deployment. It is not for the app's end users.

## Set up

```bash
go install github.com/crydensync/csax@latest
csax config init
```

## Everyday commands

```bash
csax users get someone@example.com
csax sessions list --user someone@example.com
csax sessions revoke-all --user someone@example.com
csax audit tail --user someone@example.com
csax audit search --event <type>
csax migrate status
csax doctor
```

Check a user, see their sessions, end them all and read their history, with no SQL.

## Helpers that read, never act

```bash
csax digest                        # plain-English summary of recent activity
csax support diagnose <email>      # why can't this user log in?
csax config-tuning                 # suggested config changes, never applied
csax ai ask "<question>"           # question over your own data
```

These look and report. Locking an account, changing a setting or revoking a session is always a separate command that a person runs.

## Two modes

| Mode | How | Needs |
| --- | --- | --- |
| Direct database | the default | `DATABASE_URL` |
| API client | set `CSAX_API_URL`, then `csax login` | no database credential |

Some commands, like unlocking a user or revoking sessions, stay direct-database only on purpose, so that power is not quietly routed over HTTP.

## Output

Tables are coloured with box drawing in a terminal, and plain when piped or when `NO_COLOR` is set. Many commands accept `--json`.
