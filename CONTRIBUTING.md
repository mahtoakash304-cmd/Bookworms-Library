   # 🤝 Contributing to BookWorms Lib

Thank you for your interest in contributing! This is an open-source project and every contribution — code, design, documentation, or bug reports — is genuinely valued.

---

## 📋 Before You Start

- Check [open issues](https://github.com/mahtoakash304-cmd/bookworms-lib/issues) to avoid duplicates.
- For major features, open an issue first to discuss the idea.
- Read the [Code of Conduct](CODE_OF_CONDUCT.md).

---

## 🛠 Development Setup

```bash
# 1. Fork the repo, then clone your fork
git clone https://github.com/YOUR_USERNAME/bookworms-lib.git
cd bookworms-lib

# 2. Install dependencies
npm install

# 3. Copy env template
cp .env.example .env

# 4. Start dev server
npm run dev
```

---

## 🌿 Branching Convention

Always branch off `main`:

```bash
git checkout -b <type>/<short-description>
```

| Branch type | Example |
|---|---|
| `feat/` | `feat/reading-goal-tracker` |
| `fix/` | `fix/mobile-navbar-overflow` |
| `docs/` | `docs/update-api-reference` |
| `refactor/` | `refactor/useBooks-hook` |
| `chore/` | `chore/upgrade-tanstack-query` |

---

## 💬 Commit Messages

We follow **Conventional Commits**:

```
<type>(<scope>): <short summary>

[optional body]
[optional footer]
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`

**Examples:**
```
feat(profile): add reading goal progress bar
fix(navbar): resolve mobile menu z-index overlap
docs(readme): update deployment instructions
chore(deps): upgrade vite to 5.0
```

---

## ✅ PR Checklist

Before opening a pull request, ensure:

- [ ] Code follows the existing style (run `npm run lint && npm run format`)
- [ ] No unnecessary `console.log` statements
- [ ] New components have descriptive prop comments
- [ ] The PR description explains **what** and **why**
- [ ] Screenshots included for UI changes
- [ ] No breaking changes (or breaking changes are clearly documented)

---

## 🎨 Style Guide

- **Components:** PascalCase (`BookCard.jsx`)
- **Hooks:** camelCase prefixed with `use` (`useBooks.js`)
- **Files/folders:** kebab-case for non-component files (`books.js`)
- **CSS:** Tailwind utility classes; use `@layer components` for reusable patterns
- **Props:** Destructured in function signature; no default `props` object

---

## 🚫 What We Won't Merge

- Breaking the editorial dark-luxury design system
- Dependencies that significantly increase bundle size without clear benefit
- Code with unresolved ESLint errors
- PRs without a description

---

Thank you for helping make BookWorms Lib better. 📖
