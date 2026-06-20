# Kunthive Labs — Website

> The official website for [Kunthive Labs](https://labs.kunthive.in) — an AI innovation lab in Bangalore building agentic AI systems, generative AI applications, and open-source developer tools.

This is the marketing and project-showcase site for Kunthive Labs. It presents the lab's mission and walks through its open-source projects — [Saravapos](https://github.com/kunthive-Labs/Saravapos), [Margana](https://github.com/kunthive-Labs/Margana), and [Arthaive](https://github.com/kunthive-Labs/Arthaive) — with animated, interactive explainers of how each one works. The site is optimized for both humans and AI crawlers (it ships `llms.txt`, `llms-full.txt`, a sitemap, and structured headers).

## ✨ Features

- Animated landing experience built with Framer Motion
- Interactive "how it works" walkthroughs for each Labs project
- AI-discoverable: `llms.txt` / `llms-full.txt`, `sitemap.xml`, `robots.txt`
- Security & caching headers configured for Vercel deployment
- React Compiler enabled for optimized rendering

## 🛠️ Tech Stack

- **React 19** with the React Compiler (Babel plugin)
- **TypeScript**
- **Vite** as the build tool
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Framer Motion** for animation
- **Vercel** for hosting

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation & local development
```bash
npm install
npm run dev      # start the Vite dev server with HMR
```

### Build & preview
```bash
npm run build    # type-check (tsc -b) and build for production
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```

## 📁 Project Structure

```
.
├── index.html            # entry HTML (SEO title, meta)
├── src/
│   ├── main.tsx          # app bootstrap
│   ├── App.tsx           # page content & interactive sections
│   └── index.css         # global / Tailwind styles
├── public/               # static assets + llms.txt, sitemap, robots, icons
├── vite.config.ts        # Vite + React + Tailwind config
└── vercel.json           # deployment headers & caching
```

## 📄 License

Proprietary — © Kunthive Labs. The code in the lab's open-source projects is licensed within their respective repositories.

---

Part of [kunthive-Labs](https://github.com/kunthive-Labs) — open experiments in AI & tooling.
