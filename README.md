# Vasanani Rugs

Premium handcrafted carpets & rugs e-commerce website — React + Vite.

**Brand: Vasanani Rugs**

## Tech Stack

- React 19 + Vite
- CSS (Tailwind v4 via Vite plugin + custom editorial styles)
- Fully responsive multipage SPA
- Public-domain product photography (The Met / Wikimedia)
- Cashfree Payments integration (`server/`)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── components/       # AnnouncementBar, Header, Footer, ProductCard
├── pages/            # Home, Shop, Product, Cart, guides, Admin
├── data/products.js  # Catalogue + localStorage override helpers
├── lib/store.js      # Cart, navigation, money helpers
├── App.jsx           # Client-side routes
└── main.jsx
server/               # Express + Cashfree API
public/               # Static images
docs/                 # GitHub Pages build output (auto-published)
```

## Features

- Announcement bar, sticky header, search
- Home, Shop (filters), Product detail, Cart, Checkout
- Guides: materials, weaving, placement, styles, glossary, buying
- About, Contact, Shipping, FAQs, Legal
- **Admin panel** at `/admin` — product CRUD (browser localStorage)
- Cashfree payment flow via separate `server/`

## Admin panel

1. Open `/admin` on the site.
2. Password (demo): `vasanani2026`
3. Add / edit / delete products. Changes persist in the browser via `localStorage`.
4. “Reset defaults” clears overrides and reloads the built-in catalogue.

> Note: Admin edits are local to the visitor’s browser. For production, wire the same UI to a database API on `server/`.

## Build & Deploy

```bash
npm run build
```

Static files go to `dist/`.  
GitHub Pages: https://ersharaddubey.github.io/vasnani-rugs/

The workflow builds on push to `main` and publishes into `docs/`.

## Cashfree payment setup

GitHub Pages is static, so `server/` must be hosted separately (Render, Railway, VPS) with the whole repository checked out.

1. Copy `server/.env.example` to `server/.env` and add your Cashfree **sandbox** keys.
2. Run `npm install`, then `cd server && npm install && npm start`.
3. In GitHub: Settings → Secrets and variables → Actions → Variables, set `VITE_API_URL` to the server URL, then rerun the workflow.
4. In Cashfree set the webhook to `https://YOUR-SERVER/api/cashfree/webhook` and whitelist your website domain.
5. After sandbox testing, switch to live keys and `CASHFREE_ENV=production`.
