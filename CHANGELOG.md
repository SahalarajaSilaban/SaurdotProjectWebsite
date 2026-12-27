# Changelog

All notable changes to the Saurdot website (`saurdot.site`), ordered newest first.

## [2.3.0] – 2026-12-27 – 2026 activities & interactive cultural philosophy (latest)

### Added
- Three new 2026 documented activities in `src/data/activities.ts` with 26 responsive HD & SM WebP photos:
  - *Langkah Muda Menginspirasi — UPT SD Negeri 080 Hutasoit I* (`12 November 2026`, 10 photos)
  - *Sukacita Sekolah Minggu - GPdI ECC Doloksanggul* (`23 Agustus 2026`, 7 photos)
  - *Belajar Bersama Saurdot - SD Negeri 177061 Silaban Margu* (`16 Agustus 2026`, 9 photos)
- Bilingual *Saurdot Satahi Saoloan* philosophy section on Home (`/`) and About (`/about`) featuring bold italic **Cormorant Garamond** editorial typography and a custom carved Batak Gorga-outlined CTA button (`GorgaOutlinedButton`, framed with `divider-gorga-horizontal.svg` and `divider-gorga-vertical.svg`).
- Text-free Batak house & Gorga emblem (`LogoHouseGorga.svg` / `LogoHouseGorga-light.svg`) extracted from `LogoFor3D-vector.svg`, paired with `InteractiveLogoPhilosophy.tsx` (seamless radial aura, looping gold-outlined black click cursor hint, and zero-reflow hover typewriter Idea Cloud).
- Centered multi-layered `JabuBolonGorgaBackdrop` built from `Vektor_Ornamen_Gorga_Batak` (`gorga-singa-medallion-crimson.svg` and `gorga-singa-medallion-gold.svg`).

### Changed
- Overhauled *Filosofi Jabu Bolon* (`Jabu Bolon Philosophy`) into a centered architectural triptych on Home (flanked by activity polaroids with the Rumah Bolon card anchored below) and a matching centered composition on About.
- Increased Gorga ornament opacity (~30%) across light parchment and sandstone backgrounds for clearer visual contrast.
- Updated `public/llms.txt` to include all five 2025–2026 documented activities and refined activity cover thumbnails (deduplicating the card cover from the 4-photo preview strip).

### Fixed
- Swapped the contents of `UPT SD Negeri 177061 Silaban Margu` and `UPT SD Negeri 080 HUTASOIT I` folders so each activity matches the actual school signboard in its photos.

## [2.2.0] – 2026-12-12 – PageSpeed, WebP media, SEO & security hardening

### Added
- Crawler, sitemap, and agentic discovery files: `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `public/.well-known/ard.json`, and `public/404.html` (with explicit HTTP 404 handling for unimplemented `/.well-known/*` paths in `netlify.toml`).
- Security and caching headers in `netlify.toml`: HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, COOP, strict `Content-Security-Policy`, and immutable caching for `/assets/*`.
- Production source maps (`build.sourcemap: true`) and isolated `react-vendor` / `three-vendor` chunk splitting in `vite.config.ts`.
- Transparent `LogoFor3D-fallback.webp` for instant, zero-CLS Hero rendering before 3D hydration.

### Changed
- Split the Three.js scene into lazy-loaded `Saurdot3DScene.tsx` deferred past first paint (`requestIdleCallback`), excluding `three-vendor` from initial `modulepreload`, capping DPR (`1` mobile / `1.5` desktop), pausing `requestAnimationFrame` when off-screen or hidden, and falling back to the static logo on `prefers-reduced-motion` or CPU software renderers (`SwiftShader`).
- Lazy-loaded non-home routes (`AboutPage`, `ActivitiesPage`, `MembersPage`, `ContactPage`) and switched Google Fonts to CSP-safe non-blocking loading (`media="print"` activated in `src/main.tsx`).
- Converted activity and member photos to responsive HD (`1600px`) / SM (`720px`) WebP and `LogoKiriAtas-clean` to 2x Retina WebP (reducing `public/media/` from ~198 MB to ~17 MB) while keeping original uncompressed Gorga SVGs/PNGs.
- Updated Home page polaroid photo selections (`IMG_9372-sm.webp` in the upper polaroid, `IMG_9469 (1)-sm.webp` in the Goals section).

### Fixed
- Accessibility heading hierarchy across all pages (`h1 → h2 → h3`, adding `<h1 className="sr-only">` in the 3D Hero and replacing Footer `<h4>` headings with `<p>`).

## [2.1.0] – 2026-12-12 – UI polish, Saurdot 2.0 members & SEO foundation

### Added
- Full names and 3-photo galleries for all 9 **Saurdot 2.0** (`Angkatan XIII`) members, updating generation filter labels to `Saurdot 1.0 (XII)` and `Saurdot 2.0 (XIII)`.
- Formatted community contact phone (`0818-0550-0113`), full community address (*SMAN 2 Lintongnihuta, Desa Siponjot-Silaban, Kec. Lintong Nihuta, Kab. Humbang Hasundutan, Sumatera Utara*), and centered footer copyright/builder credit (`© 2026 Saurdot Social Project · Built by Sahalaraja`).
- Google-compliant multi-size favicons (`favicon.ico`, `32/48/96/192/512px`, `apple-touch-icon.png`), `site.webmanifest`, Open Graph tags, `WebSite`/`Organization` JSON-LD metadata, and Google Search Console verification (`googlea3e8513ce9406f7f.html`).

### Changed
- Reordered Navbar and Footer navigation to `Home → About → Activities → Members → Contact`, enlarged the Footer logo, removed redundant footer tagline copy, and refined the Home motto copy.
- Updated Activities (`bgKegiatan.png`) and Members (`bgAnggota.png`) header backdrops, refined the About quote card, balanced dual stacked crimson Gorga framing on Contact, and set the HKBP Sirisirisi activity date to `16 November 2025`.

### Fixed
- Seamless horizontal periodic tiling on Gorga and Ulos SVG section dividers.
- Unified member card heights across all Saurdot 1.0 and 2.0 portrait cards.

## [2.0.0] – Cultural redesign

### Added
- True 3D hero logo: `LogoFor3D.png` traced to a two-layer vector (`LogoFor3D-vector.svg`) and extruded with Three.js, keeping the original shape.
- 26 floating white, slightly sparkling 3D Aksara Batak letters (19 glyphs, varied small sizes) replacing the dot particles.
- Gorga and Ulos dividers and ornaments from the supplied folders, cleaned into `public/media/Gorga/processed/` (transparent backgrounds, stock watermark cropped out).
- Activity *Kunjungan Sekolah Minggu – HKBP Sirisirisi* (16 photos); the Saitnihuta activity now uses its 15 real photos.
- Members page with **Saurdot 1.0** (8 members with their roles and photos) and **Saurdot 2.0** (9 members, Rafael as Chairman), a generation filter, and a photo switcher for multi-photo members.
- `virtual:gen2-photos` Vite plugin that auto-detects photos dropped into Saurdot 2.0 member folders.
- `README.md` and this changelog.

### Changed
- Hero background changed from dark red to a warm cream-to-terracotta gradient with Gorga accents.
- Navbar and footer logo replaced with `LogoKiriAtas` (background made transparent).
- Home page: the white box around the Visi was removed, and the text is now bright red with a subtle glow.
- All pages moved to a multi-tone palette (parchment, sandstone, crimson, charcoal) instead of uniformly dark.
- App root and `<body>` background aligned with the new light palette.
- `MEDIA_GUIDE.md` rewritten for the current folder layout.

### Fixed
- Letter counters (A, R, D, O) and roof cut-outs filled in solid in the 3D logo: fixed with `evenodd` fill rule, a cleaner vector trace, and extrusion depth proportional to stroke thickness.
- `vite.config.ts` no longer relies on `__dirname` in an ES module.

## [1.0.0] – Initial rebuild

### Added
- Vite + React 19 + TypeScript + Tailwind CSS v4 project with Three.js, Framer Motion, React Router and Lucide.
- Five pages: Home (100vh 3D hero, motto, philosophy, Visi & Misi, goals), Activities (filterable catalog + photo lightbox), Members, About, Contact.
- Bilingual Indonesian (default) / English switcher.
- Contact form via Netlify Forms (hidden detection form in `index.html`, SPA fallback in `netlify.toml`).
- Batak-inspired motifs and design tokens.
- `MEDIA_GUIDE.md`.

### Fixed
- Invalid `globals` version in `package.json`.
- Fast-refresh ESLint warning in `LanguageContext.tsx`.

### Verified
- `npm run build` and `npm run lint` pass with no errors or warnings; all five routes checked in the browser with no console errors.
