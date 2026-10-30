# 🚀 Deployment Guide — BookWorms Lib

This guide covers deploying BookWorms Lib to **Vercel** (the recommended platform for this Vite/React app).

---

## Option 1 — Vercel (Recommended, Free)

### Via Vercel Dashboard (Zero-config)

1. Push your code to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your `bookworms-lib` repository.
4. Vercel auto-detects Vite. Confirm these settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. To use shared cloud storage, under **Environment Variables**, add
   `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (or the legacy
   `VITE_SUPABASE_ANON_KEY`). Without these, the app uses browser local storage.
6. Click **Deploy**. Done ✅

Every push to `main` will trigger an automatic redeployment.

### Via Vercel CLI

```bash
# Install CLI globally
npm i -g vercel

# Login
vercel login

# Deploy from project root
vercel

# Deploy to production
vercel --prod

# Add Supabase environment variables
vercel env add VITE_SUPABASE_URL production
vercel env add VITE_SUPABASE_PUBLISHABLE_KEY production
```

### Custom Domain

```bash
vercel domains add yourdomain.com
```

Or configure in Vercel Dashboard → Project → Settings → Domains.

---

## Option 2 — Netlify

1. Go to [app.netlify.com](https://app.netlify.com) → **New site from Git**.
2. Connect your GitHub repo.
3. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Add environment variables under **Site Settings → Environment**.
5. Deploy.

Add a `public/_redirects` file for client-side routing:

```
/* /index.html 200
```

---

## Option 3 — GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

Update `vite.config.js`:

```js
export default defineConfig({
  base: "/bookworms-lib/", // your repo name
  // ...
});
```

```bash
npm run deploy
```

---

## Environment Variables in Production

> ⚠️ Never commit `.env` to Git. Always set variables through the platform UI.

| Variable | Where to Set |
|---|---|
| `VITE_SUPABASE_URL` | Vercel Dashboard → Environment Variables |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Vercel Dashboard → Environment Variables |

All Vite env vars must be prefixed with `VITE_` to be available in the browser bundle.

---

## Build Optimisation Tips

- The production build (`npm run build`) uses Vite's Rollup bundler.
- React, React Router, and TanStack Query are split into separate chunks for better caching.
- Tailwind purges all unused CSS classes automatically in production.
- Target bundle size: < 200 KB gzipped.

---

## Post-Deployment Checklist

- [ ] Site loads at your domain
- [ ] Book search works (Open Library calls succeed)
- [ ] All routes (`/`, `/profile`, `/admin`, `/book/:id`) load correctly
- [ ] No console errors in production build
- [ ] Favicon displays correctly
- [ ] Mobile layout is correct
