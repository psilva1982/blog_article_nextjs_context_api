# Context API in Next.js

Code for the article "Context API no Next.js: é encanamento, não caixa d'água", published in Portuguese on the blog Notas de Campo.

A light and dark theme that survives a page reload, the current user, notifications and a cart, each in its own context. It uses Next.js 16.5, React 19.3 and TypeScript, with the App Router.

## Running it

You need Node 22.

```bash
npm install
npm run dev
```

- `http://localhost:3000` shows the dashboard, with a chart that changes color along with the theme.
- `http://localhost:3000/products` shows the shop, with the cart.
- To see a signed-in user, create a `session` cookie with the value `demo` in your browser.

## Tests

```bash
npm test
npm run typecheck
npm run lint
```

## Following the article through the commits

1. Theme with `useState`, not persisted yet (section 4, steps 1 to 6).
2. Theme stored in the browser, with no flash on first paint (section 4, steps 7 and 8).
3. User, notifications and cart (sections 3, 5, 6 and 8).

The product list page and `get-product.ts` exist only here; the article does not show them. On-screen text is in Portuguese, as in the article.
