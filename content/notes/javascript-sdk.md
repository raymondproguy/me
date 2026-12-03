---
title: "The JavaScript/TypeScript SDK"
slug: "javascript-sdk"
category: "SDK"
excerpt: "Log in from a browser or Node without hand-rolling tokens and refresh."
order: 6
published: true
---

```bash
npm install @crydensync/sdk
```

## Use it

```ts
import { Cryden, CrydenError } from "@crydensync/sdk";

const cryden = new Cryden({ baseUrl: "https://auth.yourapp.com" });

await cryden.signUp("devray@example.com", "SecurePass123!");
await cryden.login("devray@example.com", "SecurePass123!");

const sessions = await cryden.listSessions();
```

## Handle errors by code

```ts
try {
  await cryden.login(email, password);
} catch (err) {
  if (err instanceof CrydenError) {
    switch (err.code) {
      case "invalid_credentials": break;
      case "account_locked": break;
      case "rate_limited": break;
    }
  }
}
```

## What it does for you

- Stores tokens in `localStorage` in a browser and in memory elsewhere. Pass your own adapter for React Native or encrypted storage.
- On an expired access token it refreshes once and retries the request.
- If the refresh token is expired or has been reused, it clears stored tokens. Catch the error and send the user to login.

## One thing worth knowing

If you call the raw API yourself, copy the same pattern: on a 401, call `/v1/refresh` once, then retry the original request. Done right, users never notice a token expired.
