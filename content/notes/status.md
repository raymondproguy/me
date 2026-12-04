---
title: "Where it stands"
slug: "status"
category: "Overview"
excerpt: "What is shipped, what is not verified yet and what stands between here and a wider audience."
order: 9
published: true
---

This note is deliberately plain about limits.

## Shipped

- The engine, with the features listed in [Cryden, the engine](/notes/engine)
- The HTTP API with a full REST surface and an automated smoke test run in CI
- The admin CLI, including API-client mode and the read-only helpers
- The JavaScript/TypeScript SDK, verified against a live API instance
- Typebook, running in production, and the documentation site

## In progress

- The Python SDK and CSAX+ are not released yet. Both can be cloned and run locally.

## Not yet independently verified

- There has been no external professional security audit. There is extensive automated and integration testing, but that is not the same assurance.
- The edge rate limit default is a reasonable starting value, not one derived from real traffic.

## What stands between here and wider adoption

- An independent security audit
- A longer production track record
- More than one maintainer
- SSO and SAML, which are deliberately deferred

## Who should use it now

It is a credible choice for Go teams that want embeddable auth and for self-hosters who want full control of their user data. It is not yet an industry standard, and the project does not claim to be one.

The roadmap in the [documentation](https://crydensync-docs.vercel.app) is the detailed, current version of this list.
