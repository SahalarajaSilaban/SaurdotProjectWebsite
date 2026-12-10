# Changelog

> **Note:** this project folder is not yet a git repository, so there is no commit history. This changelog was reconstructed from the development sessions in which the site was built, newest first. Once the project is committed to GitHub, future entries can follow real commits.

## [2.0.0] – Cultural redesign (latest)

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
