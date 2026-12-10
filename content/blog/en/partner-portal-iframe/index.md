---
title: "Why wouldn't the Partner Portal load in an iframe?"
date: "2026-12-10"
excerpt: "The browser blocked the iframe, the deployed build was outdated, and the token came from another API. Here's what it took to test the new screens inside Carga Pontual."
tags: ["Frontend", "Iframe", "Authentication", "Migration"]
author: "José Sanches"
---

In the first round of testing, the new Partner Portal wouldn't open inside Carga Pontual. Opening the same URL in another tab helped narrow it down. Outside the iframe, the browser loaded the page, but the portal still showed its own menu and the Vehicle screen was marked as under construction. Even with the right build, the portal API still had to accept the credential passed by the legacy application.

The plan was to replace screens gradually, starting with Driver and Vehicle. Customers would keep signing in to Carga Pontual and using the same menu entries. The legacy application already opened Checklist screens in iframes, so the team reused that mechanism. For the portal to fit into that flow, the browser had to allow embedding, the environment had to serve the right version, and the portal had to pick up the session the user had already started.

## One symptom, three causes

**The server policy blocked the iframe.** The portal response included `X-Frame-Options: SAMEORIGIN`. Carga Pontual and the portal used different origins, so the browser refused to embed the page. Opening it directly worked because there was no iframe involved. The proposed configuration used `Content-Security-Policy` with `frame-ancestors` to specify which origin could embed the portal. Applying that policy was left to the infrastructure team. [MDN on `frame-ancestors`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors)

**The environment was serving an older build.** The deployed version was missing both embedded mode and the Vehicle screen. Opening the page directly exposed this second problem while the iframe was still blocked. That made it possible to check the deployed version and layout before testing inside Carga Pontual again.

**The token belonged to Checklist.** The legacy application already knew how to build the URL for an authenticated iframe, but it passed the credential it used for Checklist screens. The portal API expected a token of its own. Allowing the iframe and updating the build got the browser to the right screen. Loading the data still required a valid session.

## How did the session reach the portal?

On opening inside the iframe, the portal read the token from the URL and immediately removed the parameter by replacing the current history entry. The API validated the credential before the portal displayed any data. The portal kept the session in `sessionStorage`, along with a flag for embedded mode. Opening a record or returning to the list kept the user in the content-only layout. Removing the token from the address reduced its exposure in the browser, and the initial request still carried it in the URL. That made the handoff a temporary measure. [MDN on `history.replaceState()`](https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState)

Embedded mode also changed what happened when the session expired. In the standalone portal, a `401` led to the sign-in screen. Inside Carga Pontual, the response cleared the credential and asked the user to sign in again to the main application. Permissions still applied. A user without viewing access saw a message inside the iframe.

## How long could sign-in wait for the new API?

At the time, the portal API issued tokens only through username-and-password sign-in. As a temporary measure, Carga Pontual made that second sign-in after accepting the user's password and kept only the resulting token in its session. The connection had **3 seconds** to complete within a **5-second** request timeout. If the portal API rejected the request or was unavailable, sign-in to Carga Pontual still succeeded, with the portal token absent from the session.

That path depended on the user entering a password. Anyone signing in via Microsoft AD, OAuth, or the **Connect User** feature still needed the permanent integration. A planned API endpoint would issue a portal credential based on an already authenticated legacy session. Another proposal would keep a single iframe open and pass the credential by messaging between windows, with origin checks. The endpoint would handle issuing the token. Messaging would change how the token reached the browser and take it out of the URL. [MDN on `window.postMessage()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage)

## What was released for testing?

The December 8, 2026 release added **75 tests**, bringing the portal suite to **432**. Cases included entry with a valid, invalid, or missing token, removal of the URL parameter, navigation inside the iframe, and `401` handling in both modes. The team also checked permissions for the documents tab. Driver and vehicle history used mock data while the corresponding API queries were pending. The server policy and the legacy menu configuration were still open.

If the next screen shows the same symptom, opening the portal route directly, without the token in the URL, lets you check the deployed build independently of the embedding policy. Once the iframe loads, the API response helps you check the session. Separating those tests explained why the page could fail at different points, from the browser refusing to render it to an older build displaying the wrong screen or the API rejecting the token.

---

*Based on the [technical interview about the Partner Portal integration](https://orchestrator.inc/artifact/7x3f72xqnuxh72mizn3yayzla6).*
