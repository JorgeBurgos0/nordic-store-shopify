# Validation

## Scope and environment

Tests were performed on December 7, 2026 against the Shopify CLI development preview at `http://127.0.0.1:9292`, not the live theme. Playwright used isolated, headless browser sessions with Spanish (Mexico) locale. Browser versions: Chromium 151.0.7922.34 and Firefox 153.0. Desktop viewport: 1440 × 900; mobile viewport: 390 × 844. A separate cart was used for each session; no checkout or order was placed.

## Storefront and cart

The following passed in both browsers and both viewport sizes:

- Home, hero image and all six collection product images loaded; no horizontal overflow was observed on the home page.
- Header menu navigation to the Nordic Hogar collection and a product; adding a product from its product page.
- Quick add from the collection; `/cart/add` returned HTTP 200 and the cart contained one item.
- Increase and decrease quantity using `/cart/change`; the tested subtotal changed from MXN 690 to MXN 1,380 and back.
- The cart's live-region text changed to “Carrito actualizado: 2 artículos”. This verifies the DOM state, not speech output in an actual screen reader.
- Removal returned the cart to zero items and the drawer displayed its empty state.
- Error handling: Playwright intercepted one real `/cart/change` request and returned a simulated HTTP 422 with an error message. The error was shown and the actual cart remained unchanged. This is an injected failure, not a naturally occurring Shopify error.

The product name “Table lamp” is intentional. The product-template share label was corrected from “Share” to “Compartir” in the development theme. Speech output with a screen reader has not been tested.

## Lighthouse

Lighthouse 13.7.0, Chromium 151 headless, December 7, 2026. One final run per preset after configuring the store meta description, with Lighthouse default simulated throttling; the development server uses HTTP and injects development tooling. These values are lab observations, not production or field metrics.

| Preset | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile (412 × 823, simulated mobile throttling) | 79 | 100 | 54 | 100 | 3.1 s | 4.2 s | 100 ms | 0 |
| Desktop (Lighthouse desktop preset) | 97 | 100 | 54 | 100 | 0.9 s | 1.1 s | 0 ms | 0 |

The mobile LCP element was the hero image. Shopify delivered it as AVIF (approximately 19.7 kB transferred); Lighthouse detected the high-priority hint, eager loading and initial-document discovery, and reported no image-delivery savings. The final LCP measurement was 4.2 s under simulated throttling. These observations do not establish that changing the image would improve performance, so it was retained.

The 54 best-practices score reflected four failed audits:

- **HTTPS:** the CLI preview uses HTTP, and Shopify's `origin_trials` script was requested over HTTP. This result is specific to the measured local preview; an HTTPS storefront must be tested separately.
- **Third-party cookies:** Lighthouse reported a `shop.app` cookie associated with Shopify's account/payment components.
- **Browser console:** Shopify's account component reported a missing `customer-account-main-menu`; the preview also logged failed Storefront API requests, a blocked HTTP/CORS request for Shopify's `origin_trials` script, a missing `favicon.ico`, and a `shop.app` frame blocked by CSP. The favicon was not configured. These observations do not establish which conditions persist on a production HTTPS storefront.
- **DevTools Issues:** cookie and frame CSP issues involved Shopify's `shop.app` resources under the localhost preview.

No failed best-practices audit was traced to the Nordic hero or cart changes. The initial SEO audit reported a missing home-page meta description. The store owner configured it in Shopify preferences; the final audit passed the meta-description check. Scores should also be checked against a representative HTTPS storefront.

## Automated checks and CI

- Shopify CLI 5.2.2 Theme Check: 200 files, 0 errors, 27 warnings; the warning count matches the original Dawn baseline.
- `node --test tests/cart-announcement.test.cjs`: passed with a simulated DOM. This complements, but does not replace, the real browser checks above.
- GitHub Actions on `main`, commit `210c1c8`: [passed](https://github.com/JorgeBurgos0/nordic-store-shopify/actions/runs/47936995970). Branch and pull-request checks should be reviewed separately.
