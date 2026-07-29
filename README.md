# Samsung Home Appliances — Storefront

A React storefront that talks to the `headless_store` FastAPI backend —
browsing products, registering/logging in, and placing orders that land
directly in Odoo as real sales orders.

## Design notes

Product cards are built around the spec-sheet/energy-label vernacular of
appliances: SKU codes in monospace, and a signature **stock rating** tag on
each card styled like the star-rating stickers on real appliances — except
it's driven by actual `qty_available` data, not decoration. Products
without a photo in Odoo fall back to a matching line-art illustration
instead of a broken image or empty gap.

## 1. Install dependencies

```bash
npm install
```

## 2. Point it at your backend

```bash
cp .env.example .env
```

Edit `.env` if your FastAPI backend isn't running at the default
`http://localhost:8000`.

## 3. Run it locally

```bash
npm run dev
```

Open **http://localhost:5173**. Make sure the `headless_store` backend
(`uvicorn app.main:app --reload --port 8000`) is running first, and that
you've already run `/products/sync` at least once so there's something to
browse.

## 4. Try the full flow

1. Browse products on the home page
2. Add a few to your cart (top-right cart icon)
3. Go to Cart → you'll be prompted to log in if you haven't already
4. Register a new account (or log in with one you made via `/docs` earlier)
5. Place the order
6. Check **Odoo → Sales → Orders** — it should appear there, same as
   testing through Swagger did

## 5. Build for production

```bash
npm run build
```

Outputs static files to `dist/` — this is what gets deployed.

## 6. Deploy to Vercel

- Push this folder to a GitHub repo (or drag-and-drop deploy via the Vercel
  dashboard)
- Import the repo in Vercel — it auto-detects Vite
- Set the environment variable **`VITE_API_URL`** in Vercel's project
  settings to your backend's real public URL (not `localhost` — that only
  works on your own machine)
- Deploy

`vercel.json` is already included so client-side routing (React Router)
works correctly on Vercel instead of 404ing on refresh.

## Project layout

```
src/
  api.js                    Fetch wrapper for the FastAPI backend
  App.jsx                   Routes: /, /login, /register, /cart
  context/
    AuthContext.jsx          JWT persistence, login/register/logout
    CartContext.jsx          In-memory cart state
  components/
    Header.jsx               Nav, cart count, auth state
    ProductCard.jsx           Product tile with stock rating + add-to-cart
    StockRating.jsx           Signature energy-label-style stock indicator
  pages/
    ProductsPage.jsx          Storefront home / product grid
    LoginPage.jsx / RegisterPage.jsx
    CartPage.jsx               Cart, checkout, order confirmation
```

## What's included

- Live product grid with images (fetched straight from Odoo), search, and
  sorting (name / price)
- Stock-rating tag per product, driven by real `qty_available`
- Persistent cart (survives page refresh - stored in `localStorage`)
- Register/login backed by the FastAPI JWT auth
- Checkout that creates a real `sale.order` in Odoo
- Toast notifications, loading skeletons, a 404 page, and a responsive
  mobile header
- Custom favicon matching the storefront's brand mark

## Known limitations (still true)

- No order history page — orders can be confirmed by checking Odoo
  directly for now. Would need a new backend endpoint (e.g.
  `GET /orders/mine`) to list a user's past orders by their linked
  `res.partner` id.
- Cart is per-browser (via `localStorage`), not synced across devices or
  tied to your account server-side.
- Search/sort happens client-side against whatever `/products` returns -
  fine for a catalog of dozens to a few hundred items, but would need
  server-side pagination for a much larger one.
