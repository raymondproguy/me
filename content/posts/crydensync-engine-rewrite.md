---
title: "Rewriting the sync engine around partial failure"
slug: "crydensync-engine-rewrite"
date: "2026-08-14"
author: "Raymond Nicholas"
tags: ["crydensync", "engineering"]
image: null
excerpt: "The original sync engine assumed the network would basically cooperate. It doesn't. Here's what changed."
published: true
featured: true
project: "CrydenSync"
---

The original CrydenSync engine assumed that a sync operation either completed or failed cleanly. In practice, most real failures happen somewhere in the middle: a connection drops mid-transfer, a client goes offline after sending part of a batch, a server restarts between two writes it thought were one.

I spent the last few weeks rebuilding the reconciliation logic around partial failure as the default case instead of an edge case. Concretely, that meant:

- Breaking sync operations into smaller, individually resumable units
- Tracking acknowledgement per unit instead of per batch
- Treating "unknown" as its own state, separate from success or failure

None of this is exotic. It's the kind of design that should have been there from the first version. It wasn't, because the first version was built to handle the sync that worked, not the one that didn't.

#crydensync #opensource
