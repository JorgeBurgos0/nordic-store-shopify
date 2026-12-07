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

The Spanish storefront showed one product title, “Table lamp”, in English. The product is shared store data and was not modified by this review. The product-template share label was corrected from “Share” to “Compartir” in the development theme. Manual visual review with a screen reader remains outstanding.

## Lighthouse

Lighthouse 13.7.0, Chromium 151 headless, December 7, 2026. One run per preset on the CLI preview homepage, with Lighthouse default simulated throttling; the development server uses HTTP and injects development tooling. These values are lab observations, not production or field metrics.

| Preset | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile (412 × 823, simulated mobile throttling) | 67 | 100 | 54 | 92 | 3.9 s | 4.0 s | 240 ms | 0 |
| Desktop (Lighthouse desktop preset) | 96 | 100 | 54 | 92 | 0.9 s | 1.1 s | 0 ms | 0 |

Best-practices findings included HTTP on localhost, third-party cookies and console/DevTools issues involving Shopify account resources. SEO reported a missing meta description. The preview and store data can influence results; no unverified claim is made that these are caused by custom theme code. Reaudit a representative HTTPS deployment after setting an appropriate store meta description.

## Automated checks and CI

- Shopify CLI 5.2.2 Theme Check: 200 files, 0 errors, 27 warnings; the warning count matches the original Dawn baseline.
- `node --test tests/cart-announcement.test.cjs`: passed with a simulated DOM. This complements, but does not replace, the real browser checks above.
- GitHub Actions on `main`, commit `210c1c8`: [passed](https://github.com/JorgeBurgos0/nordic-store-shopify/actions/runs/47936995970). Branch and pull-request checks should be reviewed separately.
