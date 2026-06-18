# Lithos

Marketing site for **Lithos** — interactive geology maps that let you peel back the
crust and trace how stones, fossils, and deep time shape the ground beneath your feet.

A five-page, dark/editorial single-page app with a signature cursor-spotlight hero,
consistent scroll-driven motion, an interactive geologic column, and a film-grain finish.

## Tech stack

- **React 18** + **TypeScript**
- **Vite 5** (build/dev)
- **Tailwind CSS 3**
- **React Router 6** (client-side routing)
- **lucide-react** (icons)
- Animation: hand-rolled **CSS keyframes** + `IntersectionObserver` (no animation library)

## Prerequisites

- **Node.js 18+** (a `.nvmrc` pins 20 — run `nvm use` if you use nvm)
- npm 9+

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server → http://localhost:5173
```

## Scripts

| Command              | Description                                        |
| -------------------- | -------------------------------------------------- |
| `npm run dev`        | Start the Vite dev server with HMR                 |
| `npm run build`      | Type-check (`tsc -b`) and build to `dist/`         |
| `npm run preview`    | Serve the production build locally                 |
| `npm run lint`       | Lint with ESLint                                   |
| `npm run type-check` | Type-check only, no emit                           |

## Environment variables

| Variable                | Purpose                                                              |
| ----------------------- | ------------------------------------------------------------------- |
| `VITE_CONTACT_ENDPOINT` | POST URL for the contact form (e.g. a Formspree form). Optional.    |

Copy `.env.example` to `.env.local` and fill in the value. **Without it, the contact
form still works** — it shows a local success state instead of delivering. Create a
free endpoint at [Formspree](https://formspree.io) (or Getform/Basin) and paste its
POST URL, then add it under **Variables** in your Railway service.

## Project structure

```
.
├── public/
│   ├── lithos.svg         # favicon
│   ├── robots.txt
│   └── sitemap.xml
├── railway.json           # Railway build + start config
├── src/
│   ├── components/        # shared layout + UI
│   │   ├── Layout.tsx     # Nav + Footer + Grain + ScrollProgress (wraps every page)
│   │   ├── Nav.tsx        # scroll/route-aware glass nav + mobile drawer
│   │   ├── Footer.tsx
│   │   ├── PageHeader.tsx # inner-page hero band (parallax image)
│   │   ├── Reveal.tsx     # scroll-triggered entrance animations
│   │   ├── Stat.tsx       # animated count-up statistic
│   │   ├── Marquee.tsx    # scrolling mineral band
│   │   ├── Strata.tsx     # interactive geologic column
│   │   ├── Testimonials.tsx
│   │   ├── Grain.tsx      # film-grain overlay
│   │   ├── ScrollProgress.tsx
│   │   ├── hooks.ts       # useInView / useCountUp / useParallax
│   │   └── ui.tsx         # Eyebrow / SectionTitle / buttons
│   ├── pages/             # one file per route
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Features.tsx
│   │   ├── Pricing.tsx
│   │   └── Contact.tsx
│   ├── Hero.tsx           # cursor-spotlight reveal hero
│   ├── App.tsx            # routes
│   ├── main.tsx           # entry + <BrowserRouter>
│   └── index.css          # fonts, Tailwind layers, keyframes
└── index.html
```

## Routing note (important for hosting)

This app uses **client-side routing** (`BrowserRouter`). Routes like `/about` only
exist in the browser, so the host must serve `index.html` for **every** path —
otherwise a hard refresh or deep link to `/about` returns 404.

This is handled by `serve -s` (the `start` script), which serves `dist/` with the
single-page-app fallback enabled.

## Before going live

The canonical/social URLs use a placeholder domain, `https://lithos.earth`. Once you
have a real domain, find-and-replace it in:

- `index.html` (canonical + `og:url`)
- `public/sitemap.xml` and `public/robots.txt`

SEO note: titles, descriptions, and OG/Twitter tags are set in `index.html` (site-level,
read by crawlers) and updated per route at runtime in `src/seo.ts`. Because this is a
client-rendered SPA, crawlers that don't execute JS see the site-level tags from
`index.html`; add prerendering/SSR later if you need per-page link previews.

## Deployment (Railway)

Configured via `railway.json`:

- **Build:** `npm run build` → static `dist/`
- **Start:** `npm run start` → `serve -s dist -l $PORT`

Railway provides the `$PORT` env var at runtime; `serve` binds it and serves the SPA
with route fallback. To deploy:

1. **New Project → Deploy from GitHub repo** and pick `Lithos-marketing-website`.
   Railway reads `railway.json` and Nixpacks auto-installs/builds.
2. Under **Settings → Networking**, click **Generate Domain** to get a public URL
   (or attach a custom domain).
3. (Optional) Under **Variables**, add `VITE_CONTACT_ENDPOINT` so the contact form
   delivers. Note: `VITE_*` vars are inlined at **build** time, so add it before the
   build — Railway redeploys automatically when you change a variable.

Or via CLI: `npm i -g @railway/cli && railway login && railway up`.

### Run the production server locally

```bash
npm run build
npm run start        # serves dist/ on http://localhost:3000 (PORT to override)
```

## Accessibility & motion

All entrance animations, the marquee, count-ups, and parallax honor
`prefers-reduced-motion: reduce`.
