---
title: "CSAG, the HTTP API"
slug: "http-api"
category: "API"
excerpt: "Run your own instance, call it from any language, and what to know about its two backends."
order: 4
published: true
---

CSAG is a self-hosted HTTP wrapper around the engine. Every consumer talks to it over plain HTTP, so no Go is needed.

## Run it

```bash
go install github.com/crydensync/csag@latest
csag env > .env      # prints the full commented template; never writes a file itself
csag
```

Docker works too, with no Go toolchain:

```bash
docker run --env-file .env -p 8080:8080 ghcr.io/crydensync/csag:latest
```

You need `JWT_SECRET`, `CORS_ORIGINS` and one database setting. The server will not start with a missing secret.

## Log in from anything

```bash
curl -X POST http://localhost:8080/v1/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"Pass@2026"}'
```

```json
{"data": {"access_token": "...", "refresh_token": "..."}}
```

Errors use `{"error": {"code": "...", "message": "..."}}`.

## Two backends

| Setting | Backend | Covers |
| --- | --- | --- |
| `DATABASE_URL` | Postgres | Everything, including the admin console |
| `SQLITE_PATH` | SQLite | Core auth only. Admin routes answer 501 |

Setting both, or neither, is a startup error.

## Migrations

They are compiled into the binary and applied on boot. If you would rather review schema changes as a separate step, set `SKIP_AUTO_MIGRATE=true` and run `csag migrate` in your pipeline.

## Second factor

Once an account has a confirmed second factor, a correct password is not enough. Login answers `200` with `second_factor_required`, a short-lived `pending_token` and the list of enrolled methods. That pending token is not an access token and does nothing anywhere else.

## Rate limiting

Two layers: the engine limits per user on login, signup and magic links, and the API limits per IP across every request. Both are in memory by default, which is right for one instance.
