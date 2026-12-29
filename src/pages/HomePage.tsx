import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Target } from 'lucide-react';
import { Saurdot3DHero } from '../components/hero/Saurdot3DHero';
import {
  GorgaBackdrop,
  GorgaOutlinedButton,
  JabuBolonGorgaBackdrop,
  RumahBolonEmblem,
  UlosDivider,
} from '../components/cultural/BatakMotifs';
import { InteractiveLogoPhilosophy } from '../components/cultural/InteractiveLogoPhilosophy';
import { useLanguage } from '../context/LanguageContext';
import { UI_LABELS } from '../data/siteContent';
import { ACTIVITIES_DATA } from '../data/activities';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const identityRef = useRef<HTMLDivElement>(null);

  const scrollToIdentity = () => {
    identityRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const saitnihuta =
    ACTIVITIES_DATA.find((a) => a.id === 'saurdot-goes-to-school-saitnihuta') ??
    ACTIVITIES_DATA[0];
  const sirisirisi =
    ACTIVITIES_DATA.find((a) => a.id === 'kunjungan-sekolah-minggu-hkbp-sirisirisi') ??
    ACTIVITIES_DATA[1];
  const saitnihutaGoalsPolaroid =
    saitnihuta.photos.find((p) => p.src.includes('IMG_9469')) ?? saitnihuta.photos[3];

  const featuredPhotos = [
    {
      src: saitnihuta.photos[0].thumbSrc,
      hdSrc: saitnihuta.photos[0].src,
      caption: saitnihuta.title,
      date: saitnihuta.date,
      tilt: '-rotate-2',
    },
    {
      src: sirisirisi.photos[0].thumbSrc,
      hdSrc: sirisirisi.photos[0].src,
      caption: sirisirisi.title,
      date: sirisirisi.date,
      tilt: 'rotate-2',
    },
    {
      src: saitnihutaGoalsPolaroid?.thumbSrc ?? saitnihuta.coverThumb,
      hdSrc: saitnihutaGoalsPolaroid?.src ?? saitnihuta.coverImage,
      caption: saitnihuta.title,
      date: saitnihuta.date,
      tilt: '-rotate-1',
    },
  ];

  return (
    <div className="bg-[#f6efe4] text-[#1b1314]">
      {/* Section 1: Fullscreen 100vh 3D LogoFor3D + Flying Aksara Batak */}
      <Saurdot3DHero onScrollDown={scrollToIdentity} />

      <UlosDivider variant="ulos" />

      {/* Section 2 (NEW): "Saurdot Satahi Saoloan" Slogan Philosophy Hook + Carved Gorga CTA Button */}
      <section
        ref={identityRef}
        className="relative overflow-hidden bg-[#f6efe4] py-20 text-[#1b1314] sm:py-28"
      >
        {/* Boosted-visibility Batak Gorga accents on warm cream backdrop */}
        <img
          src="/media/Gorga/processed/gorga-01-lineart-crimson.svg"
          alt=""
          width={736}
          height={1042}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 hidden h-[520px] w-auto -translate-y-1/2 select-none object-contain opacity-[0.18] md:block"
        />
        <img
          src="/media/Gorga/processed/gorga-01-lineart-crimson.svg"
          alt=""
          width={736}
          height={1042}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 hidden h-[520px] w-auto -translate-y-1/2 -scale-x-100 select-none object-contain opacity-[0.18] md:block"
        />
        <img
          src="/media/Gorga/processed/gorga-05-simetris-crimson.svg"
          alt=""
          width={1210}
          height={1713}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[88%] w-auto -translate-x-1/2 -translate-y-1/2 select-none object-contain opacity-[0.10]"
        />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="space-y-7"
          >
            {/* Bigger, Richer Royal Batak Display Hook */}
            <div className="relative inline-block px-3 sm:px-6">
              <span
                aria-hidden="true"
                className="font-slogan pointer-events-none absolute -left-2 -top-4 select-none text-4xl italic text-[#d4a359]/70 sm:-left-4 sm:-top-6 sm:text-6xl"
              >
                “
              </span>
              <h2 className="slogan-display-hook mx-auto py-2 text-5xl font-bold italic leading-[1.06] tracking-[0.015em] sm:text-7xl md:text-8xl lg:text-[6.25rem]">
                {t(UI_LABELS.home.sloganTitle)}
              </h2>
              <span
                aria-hidden="true"
                className="font-slogan pointer-events-none absolute -bottom-5 -right-2 select-none text-4xl italic text-[#d4a359]/70 sm:-bottom-7 sm:-right-4 sm:text-6xl"
              >
                ”
              </span>
            </div>

            {/* Bold & Elegant Slogan Philosophy Narrative */}
            <p className="font-elegant-bold mx-auto max-w-3xl pt-1 text-2xl leading-[1.6] text-[#2a1416] sm:text-[1.7rem]">
              {t(UI_LABELS.home.sloganBody)}
            </p>

            {/* Special Carved Batak Gorga Outlined Button -> Tentang (/about) */}
            <div className="pt-3">
              <GorgaOutlinedButton to="/about">
                {t(UI_LABELS.home.sloganCta)}
              </GorgaOutlinedButton>
            </div>
          </motion.div>
        </div>
      </section>

      <UlosDivider variant="gorga" />

      {/* Section 3 (SWAPPED): Vision & Mission (Dark Gorga Panel, NO White Box, Bright Subtle-Glow Crimson Visi) */}
      <section className="relative overflow-hidden bg-[#1b0d10] py-20 text-[#f5efe6] sm:py-28">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.12]"
          style={{
            backgroundImage:
              "url('/media/Gorga/Ornamen Tambahan & Desain/03_Gorga_Panel_Merah_Hitam.svg')",
          }}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
          <GorgaBackdrop tone="cream" className="h-[92%] w-full max-w-5xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="mx-auto max-w-4xl space-y-14"
          >
            {/* Vision Block — no white box; refined brighter crimson with subtle tasteful glow */}
            <div className="px-2 text-center">
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.26em] text-[#d4a359]">
                <Compass className="h-4 w-4" />
                <span>{t(UI_LABELS.home.visionLabel)}</span>
              </div>
              <p
                className="font-display mx-auto max-w-3xl text-2xl font-bold leading-relaxed sm:text-4xl"
                style={{
                  color: '#ff6464',
                  textShadow:
                    '0 0 18px rgba(255, 92, 92, 0.34), 0 2px 10px rgba(0, 0, 0, 0.45)',
                }}
              >
                “{t(UI_LABELS.home.visionText)}”
              </p>
            </div>

            {/* Mission Block */}
            <div>
              <div className="mb-6 text-center">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.26em] text-[#d4a359]">
                  <Target className="h-4 w-4" />
                  {t(UI_LABELS.home.missionLabel)}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {UI_LABELS.home.missions.map((mission, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.06 }}
                    className={`rounded-2xl border border-[#d4a359]/30 bg-[#261216]/85 p-5 backdrop-blur-sm ${
                      idx === UI_LABELS.home.missions.length - 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-mono-editorial flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#b83a3a] text-sm font-bold text-[#f5efe6]">
                        0{idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-[#f5efe6]/90 sm:text-base">
                        {t(mission)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <UlosDivider variant="gorga" />

      {/* Section 4 (SWAPPED): Symmetrical Architectural Triptych Over Centered Vektor_Ornamen_Gorga_Batak */}
      <section className="relative overflow-x-clip bg-[#efe5d5] py-16 text-[#1b1314] sm:py-24">
        <JabuBolonGorgaBackdrop />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          {/* Centered Architectural Title */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="text-center"
          >
            <h2 className="font-display text-4xl font-black tracking-tight text-[#1b1314] sm:text-5xl lg:text-[3.35rem]">
              {t(UI_LABELS.home.logoHeading)}
            </h2>
            <div className="mx-auto mt-3 flex items-center justify-center gap-2.5">
              <span className="h-[1.5px] w-12 bg-gradient-to-r from-transparent to-[#9e2a2b]/60" />
              <span className="h-2 w-2 rotate-45 border border-[#d4a359] bg-[#9e2a2b]" />
              <span className="h-[1.5px] w-12 bg-gradient-to-l from-transparent to-[#9e2a2b]/60" />
            </div>
          </motion.div>

          {/* Balanced 3-Column Triptych: Polaroid #1 (Left) | Glowing Emblem + Idea Cloud (Center) | Polaroid #2 (Right) */}
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Wing: Polaroid #1 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="order-2 sm:mx-auto sm:w-full sm:max-w-sm lg:order-1 lg:col-span-4"
            >
              <div
                className={`polaroid-frame rounded-sm transition duration-300 hover:rotate-0 ${featuredPhotos[0].tilt}`}
              >
                <img
                  src={featuredPhotos[0].src}
                  srcSet={`${featuredPhotos[0].src} 720w, ${featuredPhotos[0].hdSrc} 1600w`}
                  sizes="(max-width: 640px) 90vw, 360px"
                  alt={t(featuredPhotos[0].caption)}
                  width={720}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <p className="font-display text-sm font-bold text-[#1b1314]">
                    {t(featuredPhotos[0].caption)}
                  </p>
                  <span className="font-mono-editorial shrink-0 text-[11px] text-[#7a1f22]">
                    {t(featuredPhotos[0].date)}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Center Heart: Interactive Glowing Jabu Bolon & Gorga Emblem Anchored on the Gorga Medallion */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="relative z-30 order-1 flex flex-col items-center justify-center py-2 lg:order-2 lg:col-span-4"
            >
              <InteractiveLogoPhilosophy align="center" size="lg" />
            </motion.div>

            {/* Right Wing: Polaroid #2 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="order-3 sm:mx-auto sm:w-full sm:max-w-sm lg:col-span-4"
            >
              <div
                className={`polaroid-frame rounded-sm transition duration-300 hover:rotate-0 ${featuredPhotos[1].tilt}`}
              >
                <img
                  src={featuredPhotos[1].src}
                  srcSet={`${featuredPhotos[1].src} 720w, ${featuredPhotos[1].hdSrc} 1600w`}
                  sizes="(max-width: 640px) 90vw, 360px"
                  alt={t(featuredPhotos[1].caption)}
                  width={720}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <p className="font-display text-sm font-bold text-[#1b1314]">
                    {t(featuredPhotos[1].caption)}
                  </p>
                  <span className="font-mono-editorial shrink-0 text-[11px] text-[#7a1f22]">
                    {t(featuredPhotos[1].date)}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Foundation Anchor Card: Filosofi Rumah Bolon Spanning Cleanly Beneath the Triptych */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative z-10 mx-auto mt-10 max-w-4xl"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#9e2a2b]/30 bg-[#fffaf2]/92 p-7 shadow-xl backdrop-blur-[2px] sm:px-10 sm:py-8">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#9e2a2b] to-transparent opacity-75" />
              <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:gap-6 sm:text-left">
                <div className="mb-3 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d4a359]/45 bg-[#231013] text-[#f0c775] shadow-md sm:mb-0">
                  <RumahBolonEmblem className="h-8 w-10 text-[#f0c775]" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#1b1314]">
                    {t(UI_LABELS.home.rumahBolonTitle)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#352527] sm:text-base">
                    {t(UI_LABELS.home.rumahBolonBody)}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <UlosDivider variant="double" />

      {/* Section 5: Warm Sandstone Goals / Our Hope + Real Photo & CTAs */}
      <section className="relative overflow-hidden bg-[#ede2d1] py-20 text-[#1b1314] sm:py-28">
        <img
          src="/media/Gorga/processed/gorga-05-simetris-crimson.svg"
          alt=""
          width={1210}
          height={1713}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 h-[560px] w-auto -translate-y-1/2 opacity-[0.16]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-5"
          >
            <div className="polaroid-frame rotate-1 rounded-sm transition hover:rotate-0">
              <img
                src={featuredPhotos[2].src}
                srcSet={`${featuredPhotos[2].src} 720w, ${featuredPhotos[2].hdSrc} 1600w`}
                sizes="(max-width: 640px) 90vw, 460px"
                alt={t(featuredPhotos[2].caption)}
                width={720}
                height={540}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="mt-3 px-1">
                <p className="font-display text-base font-bold text-[#1b1314]">
                  Mauliate — {t(featuredPhotos[2].caption)}
                </p>
                <p className="font-mono-editorial text-xs text-[#7a1f22]">
                  3S • Saurdot • Satahi • Saoloan
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="space-y-6 lg:col-span-7"
          >
            <span className="font-mono-editorial inline-block text-xs font-bold uppercase tracking-[0.24em] text-[#9e2a2b]">
              {t(UI_LABELS.home.goalsLabel)}
            </span>
            <h2 className="font-display text-3xl font-black text-[#1b1314] sm:text-5xl">
              {t(UI_LABELS.home.goalsHeading)}
            </h2>
            <p className="text-base leading-relaxed text-[#352628] sm:text-lg">
              {t(UI_LABELS.home.goalsBody)}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/activities"
                className="inline-flex items-center gap-2 rounded-full bg-[#9e2a2b] px-6 py-3 text-sm font-bold text-[#f5efe6] shadow-lg shadow-[#9e2a2b]/25 transition hover:bg-[#822021]"
              >
                <span>{t(UI_LABELS.home.viewActivitiesCta)}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/members"
                className="inline-flex items-center gap-2 rounded-full border border-[#9e2a2b]/45 bg-[#fffaf2] px-6 py-3 text-sm font-semibold text-[#1b1314] transition hover:border-[#9e2a2b] hover:bg-[#9e2a2b]/10"
              >
                <span>{t(UI_LABELS.home.meetTeamCta)}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
