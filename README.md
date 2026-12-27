# Saurdot — Satahi Saoloan

Community showcase website for **Saurdot**, a youth social & educational community from SMAN 2 Lintongnihuta (est. 2025) that focuses on youth empowerment and social engagement. Live site: <https://saurdot.site> (hosted on Netlify).

The site works like a portfolio: it introduces the community and catalogs the activities it has carried out, with a Batak (Gorga / Ulos) cultural look.

- Motto: *Saurdot Satahi Saoloan*
- Instagram: [@saurdotproject](https://instagram.com/saurdotproject)
- Email: saurdotsocialproject@gmail.com
- Contact Person: `0818-0550-0113`

## Features

- **Home (`/`)** – a 100vh hero with the Saurdot logo rendered in 3D (Three.js, extruded from `LogoFor3D-vector.svg`) surrounded by floating white 3D Aksara Batak letters. Below the hero: the *Saurdot Satahi Saoloan* philosophy section (Cormorant Garamond editorial typography + custom carved Gorga-outlined CTA button to `/about`), an interactive *Filosofi Jabu Bolon* triptych with a glowing text-free `LogoHouseGorga.svg` emblem and hover typewriter Idea Cloud over a centered `Vektor_Ornamen_Gorga_Batak` medallion backdrop, Visi & Misi, community goals, and activity polaroids.
- **About (`/about`)** – the community origin story at SMAN 2 Lintongnihuta, the *Saurdot Satahi Saoloan* philosophy section, the centered *Filosofi Jabu Bolon* showcase with hover Idea Cloud, and the three movement pillars.
- **Activities (`/activities`)** – filterable catalog of 5 documented social and educational activities (2025–2026) with responsive WebP photo galleries, Lightbox viewer, and bilingual context stories:
  - *Langkah Muda Menginspirasi — UPT SD Negeri 080 Hutasoit I* (12 Nov 2026, 10 photos)
  - *Sukacita Sekolah Minggu - GPdI ECC Doloksanggul* (23 Aug 2026, 7 photos)
  - *Belajar Bersama Saurdot - SD Negeri 177061 Silaban Margu* (16 Aug 2026, 9 photos)
  - *Kunjungan Sekolah Minggu — HKBP Sirisirisi* (16 Nov 2025, 16 photos)
  - *Saurdot Goes to School — Saitnihuta* (22 Aug 2025, 15 photos)
- **Members (`/members`)** – uniform ID-style member cards with multi-photo switchers, filterable across **Saurdot 1.0 (XII)** (8 members) and **Saurdot 2.0 (XIII)** (9 members with 3-photo galleries, auto-discovered via `virtual:gen2-photos`).
- **Contact (`/contact`)** – direct message form framed by symmetrical crimson Gorga columns (powered by Netlify Forms), with phone, email, Instagram, and community address details below.
- **Navigation & Bilingual ID / EN** – primary navigation ordered `Home → About → Activities → Members → Contact` with Indonesian as default and an instant `ID / EN` switcher in the navbar.
- **Batak Gorga Theme** – multi-tone parchment, sandstone, crimson, and charcoal bands paired with seamless Gorga/Ulos dividers and uncompressed original Gorga vectors.

## Performance, SEO & Security

- **Deferred 3D & Code Splitting:** `Saurdot3DScene.tsx` and the isolated `three-vendor` chunk are lazy-loaded after initial paint (`requestIdleCallback`, excluded from `modulepreload`) with a transparent `LogoFor3D-fallback.webp`, DPR cap (`1` mobile / `1.5` desktop), off-screen/hidden-tab loop pausing, and static fallback on `prefers-reduced-motion` or CPU software renderers. Non-home pages are route-split with `React.lazy`, and Google Fonts load non-blockingly in a CSP-safe way.
- **Responsive WebP Media Pipeline:** Activity and member photos are served as high-clarity WebP (`1600px` HD for Lightbox + `720px` `-sm` thumbnails for cards/strips with `srcSet`, `loading="lazy"`, and explicit dimensions for `CLS = 0`), while Gorga SVGs/PNGs stay uncompressed for crisp lineart.
- **SEO & Agentic Discovery:** Multi-size favicons (`favicon.ico`, `32–512px`, Apple touch icon), `site.webmanifest`, Open Graph tags, `WebSite`/`Organization` JSON-LD, Google Search Console verification, plus `robots.txt`, `sitemap.xml`, `llms.txt`, and `/.well-known/ard.json`.
- **Security & Caching (`netlify.toml`):** HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, COOP, strict `Content-Security-Policy`, immutable `/assets/*` caching, HTTP `404` for unimplemented `/.well-known/*` paths, and production source maps (`sourcemap: true`).

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 19, TypeScript 5.7, Vite 7 |
| Styling | Tailwind CSS v4 |
| 3D | three, @react-three/fiber, @react-three/drei (`SVGLoader` + `ExtrudeGeometry`) |
| Animation / routing / icons | Framer Motion, React Router 7, Lucide React |
| Lint | ESLint 9 + typescript-eslint |
| Hosting / forms | Netlify (static hosting + Netlify Forms) |

## Project Structure

```text
.
├── index.html               # Entry HTML (LCP preload, fonts, favicons, JSON-LD, hidden Netlify form)
├── netlify.toml             # Build config, CSP/security headers, caching, 404 & SPA redirects
├── vite.config.ts           # Vite config, isolated chunks, sourcemaps & virtual:gen2-photos plugin
├── MEDIA_GUIDE.md           # How to add photos / members / activities
├── public/
│   ├── robots.txt, sitemap.xml, llms.txt, 404.html, site.webmanifest, favicon*
│   ├── .well-known/ard.json # Agentic discovery metadata
│   └── media/
│       ├── logo/            # LogoFor3D-vector.svg, LogoFor3D-fallback.webp, LogoHouseGorga*.svg, LogoKiriAtas-clean.webp, Saurdot-Favicon.png
│       ├── Gorga/           # Aksara Batak, Ornamen Pembatas, Ornamen Tambahan & Desain (incl. Vektor_Ornamen_Gorga_Batak), processed/
│       ├── activities/      # saitnihuta/, HKBP Sirisirisi/, GPDI ECC/, UPT SD Negeri 177061 Silaban Margu/, UPT SD Negeri 080 HUTASOIT I/
│       ├── members/         # Saurdot 1.0/, Saurdot 2.0/ (one folder per member)
│       └── placeholders/    # Member placeholder portrait
└── src/
    ├── App.tsx, main.tsx, index.css
    ├── context/LanguageContext.tsx              # ID/EN state
    ├── data/                                    # siteContent.ts, activities.ts, members.ts
    ├── components/
    │   ├── hero/ (Saurdot3DHero, Saurdot3DScene)                # Deferred 3D logo + flying Aksara Batak
    │   ├── cultural/ (BatakMotifs, InteractiveLogoPhilosophy)   # Dividers, Gorga backdrops, carved CTA & hover Idea Cloud
    │   ├── activities/ActivityGalleryModal.tsx
    │   └── layout/ (Navbar, Footer)
    └── pages/ (Home, About, Activities, Members, Contact)
```

Page content (texts in ID/EN, activities, members) lives in `src/data/`, so most updates do not require touching components. See [MEDIA_GUIDE.md](MEDIA_GUIDE.md) for adding media.

## Running Locally

Requires Node.js LTS (v20+; developed on v26).

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # type-check (tsc -b) + production build into dist/
npm run preview    # serve the production build locally
npm run lint       # ESLint
```

> On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd` instead.

## Deployment (Netlify)

- Build command: `npm run build`, publish directory: `dist` (set in `netlify.toml`).
- `netlify.toml` rewrites all routes to `/index.html` so React Router deep links work.
- **Contact form:** it uses Netlify Forms (form name `contact`). After the first deploy, in the Netlify dashboard go to *Project configuration → Notifications → Emails and webhooks → Form notifications → Add notification → Email notification*, choose the `contact` form and set the recipient to `saurdotsocialproject@gmail.com`.
- Intended workflow: push to the connected GitHub branch and Netlify builds and deploys automatically.

## Adding Content

- **Activities:** add photos to `public/media/activities/<folder>/`, then add an entry in `src/data/activities.ts`.
- **Saurdot 2.0 photos:** drop images into `public/media/members/Saurdot 2.0/<Name>/`. They are detected at build/dev time (`vite.config.ts`). Multiple photos show a photo switcher on the card.
- **Contact details:** phone number (`0818-0550-0113`), email, Instagram, and address are configured in `src/data/siteContent.ts`.

## Notes

- The 3D logo uses `public/media/logo/LogoFor3D-vector.svg`, a two-layer trace of `LogoFor3D.png`. If the logo changes, the trace has to be regenerated.
