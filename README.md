# Bing's Portfolio — Personal Website

A modern, high-performance personal portfolio website built with the latest frontend stack.

## 🛠 Tech Stack

- **React 18** + **TypeScript** — Type-safe component development
- **Vite** — Lightning fast dev server and build tool
- **Tailwind CSS** — Utility-first styling
- **shadcn/ui** — Beautiful, accessible UI components
- **Lucide React** — Icon system

## ✨ Features

- 🌙 Dark/Light mode toggle
- 🎯 Smooth section navigation with active highlighting
- ✨ Intersection Observer scroll animations
- ⌨️ Typewriter effect for roles
- 📊 Animated skill bars
- 🎨 Glass morphism & gradient effects
- 📱 Fully responsive (mobile-first)
- ⚡ Optimized build (~270KB JS gzipped to ~83KB)

## 🚀 Quick Start

```bash
npm install
npm run dev      # Development server at localhost:5173
npm run build    # Production build → dist/
npm run preview  # Preview the production build
```

## 🌐 Deployment

### Vercel (Recommended — easiest)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → "New Project"
3. Import your GitHub repo
4. Vercel auto-detects Vite → click **Deploy**
5. Done! You get a URL like `https://your-project.vercel.app`

**Custom domain**: In Vercel Dashboard → Settings → Domains → Add your domain

---

### Cloudflare Pages

1. Push your code to GitHub
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → Pages → "Create a project"
3. Connect GitHub → select repo
4. Set:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Click **Save and Deploy**

**Custom domain**: Pages → Custom domains → Add domain

---

### GitHub Pages

GitHub Actions workflow is already configured in `.github/workflows/deploy.yml`.

1. Push to GitHub
2. Go to repo **Settings** → **Pages**
3. Set **Source**: "GitHub Actions"
4. The workflow auto-runs on every push to `main`
5. Your site: `https://your-username.github.io/your-repo-name/`

**Note**: Update `vite.config.ts` `base` option if using a sub-path:
```ts
// vite.config.ts
export default defineConfig({
  base: '/your-repo-name/',  // Add this for GitHub Pages
  // ...
})
```

---

## 📝 Customization

1. **Personal info**: Edit `src/sections/Hero.tsx` — name, description, links
2. **About**: Edit `src/sections/About.tsx` — bio, stats, skills
3. **Projects**: Edit `src/sections/Projects.tsx` — add your real projects
4. **Experience**: Edit `src/sections/Experience.tsx` — work history, education
5. **Contact**: Edit `src/sections/Contact.tsx` — contact info, integrate real form service

### Contact Form Integration

To receive actual emails, connect the form to a service:

**Formspree** (simplest):
```tsx
// In Contact.tsx, change form action:
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**EmailJS** (client-side):
```bash
npm install @emailjs/browser
```

---

## 📁 Project Structure

```
src/
├── sections/        # Page sections (Hero, About, Skills, etc.)
├── components/ui/   # shadcn/ui components (40+)
├── hooks/           # Custom React hooks
├── lib/             # Utilities (cn helper)
├── App.tsx          # Root component with dark mode & scroll tracking
└── index.css        # Global styles, animations, utilities
```

---

Built with ❤️ by Bing
