# Muhammad Adil — Senior Flutter Developer Portfolio

A premium, animated, fully responsive portfolio built with **React + Vite**, **Tailwind CSS** and **Framer Motion**.

## ✨ Design

- Light and dark themes with a toggle (saved per visitor, defaults to the system setting)
- Indigo → blue → sky gradient palette, defined once in `tailwind.config.js` and `src/index.css`
- One typeface throughout: **Geist**

## 🎬 Animations

- Preloader with counter and curtain exit; circular theme-switch transition
- Letter / word masked headline reveals, typewriter role line
- Cursor-reactive dot grid and drifting aurora in the hero, parallax portrait
- Floating parallax shapes in every section and an orbiting tech-icon ring in About
- Scroll-velocity text bands, infinite tech marquee, smooth scrolling (Lenis)
- Magnetic buttons, 3D tilt cards, animated gradient borders, custom cursor
- Filterable projects with phone-screenshot fans and deep-linkable case studies
- Scroll-driven experience timeline, FAQ accordion, rising footer wordmark

Everything honours `prefers-reduced-motion`.

## 🚀 Getting Started

```bash
npm install
npm run dev       # start dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## ✏️ Personalizing

**Almost everything lives in one file:** [`src/data/portfolio.js`](src/data/portfolio.js)

Update there:

- Name, role, tagline, location, availability
- WhatsApp, LinkedIn & GitHub URLs
- Stats, about metrics, skills, experience, projects, services, certifications, FAQ
- `marqueeTech` — the scrolling tech strip under the hero

Also:

- **Resume:** drop your PDF at `public/resume.pdf` (the Download CV button points to `/resume.pdf`)
- **Photo:** `public/adil-portrait.webp` is the background-removed hero cutout, `public/adil-avatar.webp` the square version. Replace both to change the photo.
- **SEO:** update the `<title>` / meta descriptions in `index.html`
- **Projects:** each entry in `projects` has a `category` (`personal` / `client`), real `links` (`play`, `appstore`, `github`, `live` — omit any that don't exist and its button disappears), optional `shots` + `icon` in `public/projects/`, and an `access` note for private work. Every card opens a case study, deep-linkable at `/#project/<slug>`.
- **Open source:** `openSource` lists the public GitHub repos shown under the project grid.
- **Contact form:** add a free Web3Forms key to `web3formsAccessKey`; until then the form opens a pre-filled Gmail draft.

## 📁 Structure

```
src/
├── components/
│   ├── layout/        # Navbar, Footer
│   ├── sections/      # Hero, About, Services, Skills, Projects,
│   │                  # Experience, Certifications, Faq, Contact
│   └── ui/            # Shared effects and building blocks (Orbit, Shapes,
│                      # SplitReveal, InteractiveGrid, CaseStudy, ThemeToggle …)
├── data/              # portfolio.js — ALL content lives here
├── utils/             # motion.js (animation variants), theme.js (light/dark)
├── App.jsx
├── index.css          # Tailwind layers + design system classes
└── main.jsx
```

## ☁️ Deployment

**Netlify** — pre-configured via `netlify.toml`. Connect the repo; build command `npm run build`, publish dir `dist`.

**Vercel** — pre-configured via `vercel.json`. Import the repo (framework preset: Vite).

## 🛠 Tech Stack

React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion 11 · React Icons
