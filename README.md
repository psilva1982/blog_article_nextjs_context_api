# 🚰 Context API in Next.js

Context is plumbing, not a water tank. It carries values around the house; it doesn't store any.

This is the code for the article "Context API no Next.js: é encanamento, não caixa d'água", published in Portuguese on the blog psilva1982.dev. Inside you'll find a theme, the current user, notifications and a cart, each with its own pipe and no leaks between them.

Built with Next.js 16.5, React 19.3 and TypeScript, on the App Router.

## 🔧 Open the tap

You need Node 22.

```bash
npm install
npm run dev
```

Then take a tour:

- 🌙 `http://localhost:3000` is the dashboard. Toggle the theme and watch the chart change color too. Reload: it remembers.
- 🛒 `http://localhost:3000/products` is the shop. Add things to the cart. Nobody will charge you.
- 👋 Want to be greeted by name? Create a `session` cookie with the value `demo` in your browser. You are now Ada.

## 🧪 Look for leaks

```bash
npm test
npm run typecheck
npm run lint
```

## 🪜 Follow the article, commit by commit

1. Theme with `useState`: works great until you hit reload (section 4, steps 1 to 6).
2. Theme stored in the browser, with no blinding white flash at midnight (section 4, steps 7 and 8).
3. User, notifications and cart move in (sections 3, 5, 6 and 8).

The product list page and `get-product.ts` are backstage crew: they exist only here, not in the article. On-screen text is in Portuguese, as in the article. 🇧🇷
