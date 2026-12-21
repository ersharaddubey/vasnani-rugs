# Gaanth Rugs

- `client/`: React + Vite + Tailwind storefront
- `server/`: Express + MongoDB API (products, enquiries). The client does not call it yet.
- `docs/`: built site served by GitHub Pages. Do not edit by hand.

## Client (Node 22+)
    cd client && corepack enable && corepack pnpm install && corepack pnpm dev

`corepack pnpm build` writes to `docs/`.

## Server (needs MongoDB; set MONGO_URL for Atlas)
    cd server && npm install && npm start
