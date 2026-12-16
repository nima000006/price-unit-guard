# Price Unit Guard

Offline RTL checker for teams reviewing Persian storefront amounts. Open Price-Unit-Guard.html in a browser; no server or installation is required for the preview. Choose the visible and API units explicitly, and compare the amount with the outgoing integer from a synthetic payload.

This fixture assumes 1 toman = 10 rial. It does not infer a provider's unit, validate a payment gateway, move money, store inputs, or perform exchange-rate conversions. Compare your documented API contract before use. Only nonnegative integer values (up to 60 digits) are accepted. Persian, Arabic-Indic and ASCII digits work; grouping uses comma or the Arabic thousands separator. Conversions that would require fractional target units are rejected, not rounded. BigInt preserves exact arithmetic.

## Rebuild and verify from source

Node.js 24 and npm:

```
npm ci
npm run typecheck
npm test
npm run build
npx playwright install chromium --only-shell
npm run test:browser
```

The optional CHROMIUM environment variable can point to an existing Chromium executable. Dependency and browser installation need internet; opening the built preview does not. Browser tests open the exact file served to users, set an offline context, assert at 320px, track HTTP(S) requests, and test keyboard focus and the labelled fields. This is not a screen-reader audit or a payment integration test.
