# Advaith Mahadev — Portfolio

A sleek, dark cyberpunk-meets-data aesthetic portfolio built with Next.js, ready for Vercel deployment.

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Deploy to Vercel

**Option A — Vercel CLI:**
```bash
npm install -g vercel
vercel
```

**Option B — GitHub:**
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects Next.js — click Deploy ✅

## 🔐 Admin Panel

Go to `/admin` on your deployed site.

**Default password:** `advaith2024`

> **Important:** Change the password in `pages/admin.js` line 6:
> ```js
> const ADMIN_PASSWORD = 'your-new-secure-password';
> ```

### What you can edit in the admin panel:
- ✅ Personal info (name, title, tagline, email, location, socials, about)
- ✅ Skills (add/remove/adjust levels and categories)
- ✅ Tech stack (edit per category)
- ✅ Projects (add/remove/edit all fields)
- ✅ Certifications (add/remove/edit)

All changes persist via `localStorage` — no backend needed!

## 🗂️ Project Structure

```
portfolio/
├── pages/
│   ├── _app.js         # App wrapper with DataProvider
│   ├── index.js        # Main portfolio page
│   └── admin.js        # Admin panel (password protected)
├── components/
│   ├── Navbar.js
│   ├── Hero.js
│   ├── About.js
│   ├── Skills.js
│   ├── TechStack.js
│   ├── Projects.js
│   ├── Certifications.js
│   ├── Contact.js
│   └── Footer.js
├── lib/
│   ├── defaultData.js  # Your default portfolio content — edit this!
│   └── DataContext.js  # Global data state management
└── styles/
    └── globals.css     # All custom styles + Tailwind
```

## ✏️ Customising Default Data

Edit `lib/defaultData.js` to set your permanent defaults (used when no localStorage data exists, or after a reset).

Update:
- `personal.email` with your real email
- `personal.linkedin` with your LinkedIn
- `personal.github` with your GitHub
- Real project descriptions and links
- Real certification links

## 🎨 Design

- **Theme:** Dark cyberpunk with cyan (#00D4FF) and purple (#7C3AED) accents
- **Fonts:** Syne (display) + DM Sans (body) + JetBrains Mono (code)
- **Animations:** Particle network hero, skill bar fills, scroll reveals, typewriter effect
