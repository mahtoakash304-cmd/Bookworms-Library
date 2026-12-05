# 📚 BookWorms Lib

<div align="center">

![License](https://img.shields.io/github/license/mahtoakash304-cmd/bookworms-lib?color=d4af37&style=flat-square)
![Stars](https://img.shields.io/github/stars/mahtoakash304-cmd/bookworms-lib?color=d4af37&style=flat-square)
![Issues](https://img.shields.io/github/issues/mahtoakash304-cmd/bookworms-lib?color=d4af37&style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-4.x-646CFF?style=flat-square&logo=vite)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-06B6D4?style=flat-square&logo=tailwindcss)

**An editorial dark-luxury reading tracker and book library — for the discerning bibliophile.**

[Live Demo](https://bookworms-lib.vercel.app) · [Report Bug](https://github.com/mahtoakash304-cmd/bookworms-lib/issues) · [Request Feature](https://github.com/mahtoakash304-cmd/bookworms-lib/issues)

</div>

---

## ✨ Features

- **Editorial Aesthetic** — Dark luxury UI with Cormorant Garamond typography and gold accents
- **Live Book Search** — Powered by the Open Library API (no API key required)
- **Persistent Collection** — Add and remove books through the Admin page with Supabase
- **Book Details** — Open a book card to see its metadata and optional PDF link
- **Reading Shelf** — Track books as *Read*, *Currently Reading*, or *Want to Read*
- **Reading Stats** — At-a-glance stats on your Profile page
- **Curation Studio** — Admin panel to add or remove books from your collection
- **Fully Accessible** — Semantic HTML, ARIA labels, keyboard-navigable
- **Responsive** — Mobile-first layout, works on all screen sizes
- **Supabase Backend** — PostgreSQL stores the collection; Open Library adds search results

---

## 🖼️ Screenshots
<img width="2880" height="1800" alt="Screenshot 2026-12-05 120204" src="https://github.com/user-attachments/assets/ad09780a-2bf3-4b6b-90dc-4bd6350c2bcf" />

<img width="2880" height="1800" alt="Screenshot 2026-12-05 120233" src="https://github.com/user-attachments/assets/7ab5dbc7-9582-4db3-96d2-8ee6ea2216bd" />
<img width="2880" height="1800" alt="Screenshot 2026-12-05 120204" src="https://github.com/user-attachments/assets/25717c37-3c92-4dd7-9dfa-d596d4ecc00b" />




---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build Tool | Vite 4 |
| Styling | TailwindCSS 3 |
| Data Fetching | TanStack React Query v5 |
| Routing | React Router v6 |
| Icons | Lucide React |
| Book Data | Open Library API |
| Deployment | Vercel |

---

## 🚀 Quick Start

### Prerequisites

- Node.js `>= 18.0.0`
- npm `>= 9.0.0`

### 1. Clone the repository

```bash
git clone https://github.com/mahtoakash304-cmd/bookworms-lib.git
cd bookworms-lib
```

### 2. Install dependencies

```bash
npm install
```

### 3. Choose local mode or connect Supabase

The app runs without Supabase. In local mode, books are saved in this browser's
local storage; they do not sync across browsers or devices. To use a shared
database, configure Supabase:

1. Create a Supabase project.
2. In **SQL Editor**, run [`supabase/schema.sql`](./supabase/schema.sql).
   If you already created the `books` table using the earlier setup, this script adds
   the optional `pdf_url` column and preserves the generated numeric IDs.
3. In **Project Settings → API**, copy the Project URL and the Publishable key
   (or the legacy anon key). Never use a secret/service-role key in the frontend.
4. Copy `.env.example` to `.env` in the project root and set:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
   ```

   Use only the base Project URL; do not append `/rest/v1`. The app also accepts
   `VITE_SUPABASE_ANON_KEY` for older projects.

5. To attach a PDF, upload it to a public Supabase Storage bucket, copy its public
   URL, and paste that URL into the book's **PDF URL** field in Admin.

> This starter app has no user login. Its database policies allow public reading,
> adding, and deleting. Do not use the current policies for private or production
> data without adding authentication and restricting writes.

### 4. Start the app

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. 🎉

---

## 📁 Project Structure

```
bookworms-lib/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.jsx          # Top navigation bar
│   │   └── ui/
│   │       ├── BookCard.jsx        # Book grid card
│   │       ├── ErrorMessage.jsx    # Error state
│   │       ├── LoadingSpinner.jsx  # Loading state
│   │       ├── MarqueeBanner.jsx   # Scrolling gold banner
│   │       ├── SearchBar.jsx       # Search input
│   │       └── StatCard.jsx        # Profile stat tile
│   ├── data/
│   │   └── books.js                # Sample seed data + constants
│   ├── hooks/
│   │   └── useBooks.js             # React Query data hooks
│   ├── pages/
│   │   ├── Home.jsx                # / — Collection browser
│   │   ├── Profile.jsx             # /profile — Reading shelf & stats
│   │   ├── Admin.jsx               # /admin — Curation studio
│   │   └── BookDetails.jsx         # /book/:id — Book information and PDF link
│   ├── App.jsx                     # Router + QueryClient setup
│   ├── index.css                   # Tailwind + global styles
│   └── main.jsx                    # React DOM entry
├── .env.example                    # Environment variable template
├── .eslintrc.cjs                   # ESLint config
├── .gitignore
├── .prettierrc                     # Prettier config
├── index.html                      # Vite HTML entry
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## ⚙️ Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start local dev server on port 5173 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Auto-fix ESLint errors |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check formatting without writing |

---

## 🔐 Environment Variables

Supabase values are needed for persistent database storage. Without them, the
app stores the collection in this browser's local storage, starting with the
bundled sample books.

| Variable | Description | Required |
|---|---|---|
| `VITE_SUPABASE_URL` | Supabase Project URL (base URL only) | Optional |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase browser publishable key | Optional |
| `VITE_SUPABASE_ANON_KEY` | Legacy alternative to publishable key | Optional |
| `VITE_OPEN_LIBRARY_BASE_URL` | Open Library base URL (defaults to production) | No |
| `VITE_APP_NAME` | App display name | No |

Keep `.env` private; it is excluded from version control and project archives.

---

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set Supabase environment variables
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_PUBLISHABLE_KEY
```

Or connect your GitHub repo in the [Vercel Dashboard](https://vercel.com/new) for automatic deployments on every push.

See the full [Deployment Guide →](docs/deployment.md)

---

## 🤝 Contributing

Contributions are warmly welcome! Please read the [Contributing Guide](CONTRIBUTING.md) before submitting a PR.

```bash
# Fork → Clone → Branch
git checkout -b feat/your-feature

# Make changes, then
npm run lint && npm run format

# Commit (follow Conventional Commits)
git commit -m "feat: add reading goal tracker"

# Push and open a PR
git push origin feat/your-feature
```

---

## 📜 License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgements

- [Open Library](https://openlibrary.org) — Free, open book data
- [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) — Google Fonts
- [Lucide Icons](https://lucide.dev)
- [TanStack Query](https://tanstack.com/query)

---

<div align="center">
Made with ❤️ and an obsession with books.
</div>

## 🗄️ Supabase Database Setup

Version 2.0 adds a persistent Supabase database for the curated collection.

### 1. Create a Supabase project

Create a project at Supabase and open **SQL Editor**.

### 2. Create the table and policies

Run the complete SQL from `supabase/schema.sql`. It creates the `books` table, enables Row Level Security, adds read/insert/delete policies, and seeds the original six books.

> The included policies are intentionally simple for this demo. They allow anonymous visitors to insert/delete books. For a production app, add Supabase Authentication and restrict these operations to an admin role.

### 3. Add environment variables

Copy `.env.example` to `.env` and set:

```text
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Use the base Project URL only (without `/rest/v1`). You can find the URL and
Publishable key in **Supabase Dashboard → Project Settings → API**. The app
also accepts `VITE_SUPABASE_ANON_KEY` as a legacy alternative.

### 4. Install and run

```bash
npm install
npm run dev
```

The Home page reads the curated collection from Supabase. Search checks the
database first and also searches Open Library. The Admin page saves and deletes
books directly in Supabase, so changes survive refreshes and are available to
other users. Book cards open a details page; a PDF URL can be set after uploading
the PDF to a public Supabase Storage bucket.

If Supabase variables are missing, Home falls back to the original sample books and the Admin page stays disabled until the database is configured.
