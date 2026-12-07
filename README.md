# Nordic Store

Nordic Store is a demonstration home-decor storefront built on Shopify's [Dawn 16.2.0](https://github.com/Shopify/dawn/tree/v16.2.0) theme. It is a portfolio project focused on Shopify theme development, maintainable Liquid and front-end quality. The storefront uses Spanish as its primary language.

## Screenshots

Real screenshots are pending: the development preview was unavailable during the portfolio review. The [screenshots folder](docs/screenshots/) is ready for homepage, catalog, product, cart and mobile captures.

## Technologies

Shopify, Liquid, JavaScript, HTML5, CSS3, Shopify CLI, Theme Check, Git, GitHub Actions and Node.js. Shopify AI Toolkit for Codex assisted development and Liquid validation.

## Features and contributions

Dawn provides the core product cards, navigation, collection filtering, quick add, product forms and Ajax cart. Nordic Store adds:

- A responsive, configurable hero section and a reusable heading snippet.
- A neutral visual palette and settings for home, collection and product templates.
- Configuration of Dawn's featured collection to display store products.
- An accessible cart quantity announcement integrated into Dawn's existing update flow.
- A GitHub Actions workflow and a small automated test for cart announcements.

The development store contains six home-decor products and the Nordic Hogar collection. The provided CSV is a starter template; do not reimport it over existing products.

## Theme architecture

- `theme/sections/` contains merchant-configurable sections, including `nordic-hero.liquid`.
- `theme/snippets/` contains reusable Liquid components, including `nordic-heading.liquid`.
- `theme/templates/` defines home, collection and product page composition.
- `theme/assets/` holds CSS and JavaScript; `theme/locales/` holds interface translations.
- `tests/` contains isolated Node.js tests; `.github/workflows/` contains CI configuration.

## Ajax cart

Dawn uses the [Shopify Ajax Cart API](https://shopify.dev/docs/api/ajax/reference/cart) to change cart lines and refresh rendered sections. The custom announcement uses the response's item count and Dawn's existing status region and event flow. It does not add a separate cart request or event listener.

## Getting started

Requirements: Node.js 22.12 or newer, npm, Git, and access to a Shopify development store.

```bash
npm ci
npm run dev -- --store your-store.myshopify.com
```

Authenticate with Shopify and open `http://127.0.0.1:9292`. Before starting the development server, reconcile local files with any changes made in the theme editor: Shopify CLI can synchronize the development theme. Select the collection and hero image in the theme editor. Never use the live theme for development.

## Quality and CI

```bash
npm run check -- --fail-level error
node --test tests/cart-announcement.test.cjs
```

GitHub Actions runs both commands on pushes and pull requests, using `npm ci` and Shopify CLI. Theme Check fails on errors and retains warnings in its output. The workflow does not deploy or require production credentials. It has not yet run on GitHub.

The latest recorded local Theme Check inspected 200 files and reported **0 errors and 27 warnings**, matching the original warning baseline. The Node test covers singular, plural, empty-cart and error announcement behavior with a simulated DOM. JavaScript syntax and a clean dependency installation were checked locally.

## Known limitations

- Lighthouse has not been run; no performance, accessibility, best-practices or SEO scores are claimed.
- Full navigation, quick add, cart mutations, subtotals, network-error handling and screen-reader behavior need testing against the running development store.
- Desktop and mobile visual review, Chromium and Firefox checks, and real screenshots are pending.
- English storefront content is outside the current scope.

## License

The underlying Dawn theme retains its original [Shopify license and attribution](theme/LICENSE.md). The upstream [Dawn README](theme/README.md) is preserved.
