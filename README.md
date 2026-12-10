# Saurdot — Satahi Saoloan

Community showcase website for **Saurdot**, a youth social & educational community from SMAN 2 Lintongnihuta (est. 2025) that focuses on youth empowerment and social engagement. Live site: <https://saurdot.site> (hosted on Netlify).

The site works like a portfolio: it introduces the community and catalogs the activities it has carried out, with a Batak (Gorga / Ulos) cultural look.

- Motto: *Saurdot, Satahi, Saoloan*
- Instagram: [@saurdotproject](https://instagram.com/saurdotproject)
- Email: saurdotsocialproject@gmail.com

## Features

- **Home** – a 100vh hero with the Saurdot logo rendered as a real 3D object (Three.js, extruded from a vector trace of `LogoFor3D.png`), with white sparkling 3D Aksara Batak letters floating around it. Below the hero: name, motto, Rumah Bolon philosophy, Visi & Misi, goals, and activity photos.
- **Activities** – catalog of past events with photo galleries (lightbox with prev/next and thumbnails) and short contextual descriptions. Currently: *Saurdot Goes to School – UPT SD Negeri 021 Saitnihuta* (15 photos) and *Kunjungan Sekolah Minggu – HKBP Sirisirisi* (16 photos).
- **Members** – photo, name and role cards, split into **Saurdot 1.0** (8 members) and **Saurdot 2.0** (9 members). Photos dropped into a Saurdot 2.0 member folder are picked up automatically.
- **About** – the community story and cultural roots.
- **Contact** – message form at the top (Netlify Forms, delivered by email), contact details below.
- **Bilingual ID / EN** – Indonesian is the default, with a language switcher in the navbar.
- **Batak Gorga theme** – warm parchment/sandstone sections mixed with crimson/charcoal ones, plus Gorga and Ulos dividers and ornaments.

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
├── index.html               # Entry HTML (also holds the hidden Netlify Forms detection form)
├── netlify.toml             # Build config + SPA fallback redirect
├── vite.config.ts           # Vite config + virtual:gen2-photos plugin
├── MEDIA_GUIDE.md           # How to add photos / members / activities
├── public/media/
│   ├── logo/                # LogoFor3D*, LogoKiriAtas* (source + processed)
│   ├── Gorga/               # Aksara Batak, Ornamen Pembatas, Ornamen Tambahan & Desain, processed/
│   ├── activities/          # saitnihuta/, HKBP Sirisirisi/
│   ├── members/             # Saurdot 1.0/, Saurdot 2.0/ (one folder per member)
│   └── placeholders/        # Member placeholder portrait
└── src/
    ├── App.tsx, main.tsx, index.css
    ├── context/LanguageContext.tsx      # ID/EN state
    ├── data/                            # siteContent.ts, activities.ts, members.ts
    ├── components/
    │   ├── hero/Saurdot3DHero.tsx       # 3D logo + flying Aksara Batak
    │   ├── cultural/BatakMotifs.tsx     # Dividers & Gorga backdrops
    │   ├── activities/ActivityGalleryModal.tsx
    │   └── layout/ (Navbar, Footer)
    └── pages/ (Home, Activities, Members, About, Contact)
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
- **Contact details:** phone number (`081805500113`), email, Instagram, and address are configured in `src/data/siteContent.ts`.

## Notes

- The folder `Saurdot 2.0/Raphael` is shown on the site as **Rafael** (Chairman).
- The 3D logo uses `public/media/logo/LogoFor3D-vector.svg`, a two-layer trace of `LogoFor3D.png`. If the logo changes, the trace has to be regenerated.
