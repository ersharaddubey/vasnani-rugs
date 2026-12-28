# Vercel deploy (client + API)

## One project (recommended)

1. Import this repo on [vercel.com](https://vercel.com)
2. Framework preset: Vite
3. Set **Environment Variables** (Production + Preview):

| Name | Value |
|------|--------|
| `VITE_BASE` | `/` |
| `SITE_URL` | `https://YOUR-PROJECT.vercel.app` |
| `ADMIN_KEY` | your long secret |
| `CLOUDINARY_CLOUD_NAME` | ... |
| `CLOUDINARY_API_KEY` | ... |
| `CLOUDINARY_API_SECRET` | ... |
| `CASHFREE_APP_ID` | ... |
| `CASHFREE_SECRET_KEY` | ... |
| `CASHFREE_ENV` | `sandbox` (then `production`) |
| `MONGO_URL` | optional, for orders |

- Leave **`VITE_API_URL` empty** — browser calls same-origin `/api/...`
- After first deploy, set `SITE_URL` to the real Vercel URL and redeploy

4. Deploy → open `https://YOUR-PROJECT.vercel.app/api/upload/status`

Expected when Cloudinary env is set: `{ "configured": true, ... }`

## Why not GitHub Pages alone?

GitHub Pages is static only. Cashfree webhooks and Cloudinary signed uploads need this API.
