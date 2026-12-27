# Vasnani Rugs

Premium handcrafted carpets & rugs e-commerce website — elegant React + Vite design.

**Brand: Vasnani Rugs**

## Tech Stack

- React 19 + Vite
- Pure CSS (no Tailwind)
- Fully responsive
- Public-domain product photography (The Met)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── components/
│   ├── AnnouncementBar.jsx
│   ├── Header.jsx
│   ├── Footer.jsx
│   └── ProductCard.jsx
├── pages/
│   └── Home.jsx
├── data/
│   └── products.js
├── App.jsx
├── main.jsx
└── index.css
```

## Features

- Announcement bar with free-shipping message
- Sticky header with dropdown navigation
- Full-screen hero image slider
- Shop by Room section
- Bestsellers, New Arrivals, Sale & All Rugs grids
- Craft / weave technique section
- Brand story band
- Showroom / contact section
- Full footer + WhatsApp floating button
- Mobile responsive

## Build & Deploy

```bash
npm run build
```

Static files are output to `dist/`.  
GitHub Pages demo: https://ersharaddubey.github.io/vasnani-rugs/

## Cashfree payment setup

GitHub Pages is static, so `server/` must be hosted separately (Render, Railway, VPS) with the whole repository checked out.

1. Copy `server/.env.example` to `server/.env` and add your Cashfree **sandbox** keys.
2. Run `npm install`, then `cd server && npm install && npm start`.
3. In GitHub: Settings → Secrets and variables → Actions → Variables, set `VITE_API_URL` to the server URL, then rerun the workflow.
4. In Cashfree set the webhook to `https://YOUR-SERVER/api/cashfree/webhook` and whitelist your website domain.
5. After sandbox testing, switch to live keys and `CASHFREE_ENV=production`.
