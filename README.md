# Muhammad Adil — Senior Flutter Developer Portfolio

A premium, animated, fully responsive portfolio built with **React + Vite**, **Tailwind CSS** and **Framer Motion**.

## ✨ Design

Dark neon hero → bright editorial body sections → orange showcase band → dark close.
Violet · fuchsia · coral gradient system, Sora display type with Instrument Serif italic accents.

## 🎬 Animations

- Blur-in, word-by-word display headlines
- Drifting light-streak beams and a cursor-tracking glow in the hero
- Parallax portrait and copy on scroll
- Count-up statistics
- Seamless infinite marquees (tech strip, project band)
- Magnetic buttons that lean toward the cursor
- 3D tilt cards with a cursor-tracked glare
- Filterable project grid with animated layout, phone-mockup screenshot fans and cursor-following spotlight
- Case-study dialogs with staggered gallery reveal (Esc / backdrop to close, focus trapped)
- Typewriter role line in the hero
- Scroll-driven gradient rail on the experience timeline
- Sliding active indicator in the nav, animated FAQ accordion
- Scroll progress bar, footer wordmark that rises into place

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
- Phone / WhatsApp number, LinkedIn & GitHub URLs
- Stats, about copy, bento metrics, skills, experience, projects, services, certifications, testimonials, FAQ
- `marqueeTech` — the scrolling tech strip under the hero

Also:

- **Resume:** drop your PDF at `public/resume.pdf` (the Download Resume button points to `/resume.pdf`)
- **Photo:** `public/adil-portrait.webp` is the background-removed hero cutout, `public/adil-avatar.webp` the square version. Replace both to change the photo.
- **SEO:** update the `<title>` / meta descriptions in `index.html`
- **Projects:** each entry in `projects` has a `category` (`personal` / `client`), real `links` (`play`, `appstore`, `github`, `live` — omit any that don't exist and its button disappears), optional `shots` + `icon` in `public/projects/`, and an `access` note for private work. Every card opens a case study, deep-linkable at `/#project/<slug>`.
- **Open source:** `openSource` lists the public GitHub repos shown under the project grid.
- **Testimonials:** the section is hidden in `src/App.jsx` until real client quotes replace the placeholders.
- **Contact form:** add a free Web3Forms key to `web3formsAccessKey`; until then the form opens a pre-filled Gmail draft.

## 📁 Structure

```
src/
├── components/
│   ├── layout/        # Navbar, Footer
│   ├── sections/      # Hero, About, Services, Skills, Projects,
│   │                  # Experience, Testimonials, Certifications, Faq, Contact
│   └── ui/            # Beams, CountUp, CursorGlow, Magnetic, Marquee,
│                      # Reveal, ScrollProgress, SectionHeading, SkillIcon, TiltCard
├── data/              # portfolio.js — ALL content lives here
├── utils/             # motion.js — shared Framer Motion variants
├── App.jsx
├── index.css          # Tailwind layers + design system classes
└── main.jsx
```

## ☁️ Deployment

**Netlify** — pre-configured via `netlify.toml`. Connect the repo; build command `npm run build`, publish dir `dist`.

**Vercel** — pre-configured via `vercel.json`. Import the repo (framework preset: Vite).

## 🛠 Tech Stack

React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion 11 · React Icons
