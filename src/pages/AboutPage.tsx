import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_LABELS } from '../data/siteContent';
import {
  GorgaBackdrop,
  JabuBolonGorgaBackdrop,
  RumahBolonEmblem,
  UlosDivider,
} from '../components/cultural/BatakMotifs';
import { InteractiveLogoPhilosophy } from '../components/cultural/InteractiveLogoPhilosophy';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#f6efe4] pt-24 text-[#1b1314]">
      {/* Warm Parchment Story Header */}
      <section className="relative overflow-hidden bg-[#f6efe4] pb-14 pt-8">
        <div className="relative mx-auto grid max-w-5xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="font-mono-editorial text-xs font-bold uppercase tracking-[0.24em] text-[#9e2a2b]">
              {t(UI_LABELS.about.pageTag)}
            </span>
            <h1 className="font-display mt-2 text-4xl font-black text-[#1b1314] sm:text-5xl">
              {t(UI_LABELS.about.pageTitle)}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#3a2a2c] sm:text-xl">
              {t(UI_LABELS.about.lead)}
            </p>
          </div>
          <div className="hidden lg:col-span-4 lg:block">
            <img
              src="/media/Gorga/Ornamen Tambahan & Desain/02_Gorga_Tiga_Motif_Warna.svg"
              alt="Motif Gorga Batak"
              width={600}
              height={364}
              decoding="async"
              className="w-full rounded-2xl border border-[#9e2a2b]/20 shadow-md"
            />
          </div>
        </div>
      </section>

      <UlosDivider variant="ulos" />

      {/* Warm Crimson Cultural Origin Story & Rumah Bolon */}
      <section className="relative overflow-hidden bg-[#6b1b1e] py-16 text-[#f5efe6] sm:py-24">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
          <GorgaBackdrop tone="cream" className="h-full w-full max-w-4xl" />
        </div>

        <div className="relative mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-5 md:col-span-7"
          >
            <h2 className="font-display text-3xl font-bold text-[#f5efe6]">
              {t(UI_LABELS.about.originTitle)}
            </h2>
            <p className="text-base leading-relaxed text-[#f5efe6]/90">
              {t(UI_LABELS.about.originBody)}
            </p>
            <p className="text-base leading-relaxed text-[#f5efe6]/85">
              {t(UI_LABELS.home.mottoSubtitle)}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex h-full flex-col justify-between rounded-3xl border border-[#d4a359]/40 bg-[#2a0c0e]/92 p-8 shadow-xl sm:p-9 md:col-span-5"
          >
            <div>
              <p className="font-display text-2xl font-black italic leading-snug text-[#f5efe6] sm:text-3xl">
                “Saurdot, Satahi, Saoloan”
              </p>
              <p className="font-mono-editorial mt-2.5 text-xs font-bold uppercase tracking-[0.22em] text-[#d4a359]">
                SMAN 2 LINTONGNIHUTA • EST. 2025
              </p>
            </div>

            <div className="my-5 h-px w-full bg-gradient-to-r from-[#d4a359]/55 via-[#d4a359]/20 to-transparent" />

            <p className="text-base leading-relaxed text-[#f5efe6]/90">
              {t(UI_LABELS.home.visionText)}
            </p>
          </motion.div>
        </div>
      </section>

      <UlosDivider variant="gorga" />

      {/* Slogan Philosophy Section: "Saurdot Satahi Saoloan" */}
      <section className="relative overflow-hidden bg-[#f6efe4] py-16 text-[#1b1314] sm:py-24">
        <img
          src="/media/Gorga/processed/gorga-01-lineart-crimson.svg"
          alt=""
          width={736}
          height={1042}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 hidden h-[480px] w-auto -translate-y-1/2 select-none object-contain opacity-[0.18] md:block"
        />
        <img
          src="/media/Gorga/processed/gorga-01-lineart-crimson.svg"
          alt=""
          width={736}
          height={1042}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 hidden h-[480px] w-auto -translate-y-1/2 -scale-x-100 select-none object-contain opacity-[0.18] md:block"
        />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-7"
          >
            <div className="relative inline-block px-3 sm:px-6">
              <span
                aria-hidden="true"
                className="font-slogan pointer-events-none absolute -left-2 -top-4 select-none text-4xl italic text-[#d4a359]/70 sm:-left-4 sm:-top-6 sm:text-6xl"
              >
                “
              </span>
              <h2 className="slogan-display-hook mx-auto py-2 text-5xl font-bold italic leading-[1.06] tracking-[0.015em] sm:text-7xl md:text-8xl">
                {t(UI_LABELS.home.sloganTitle)}
              </h2>
              <span
                aria-hidden="true"
                className="font-slogan pointer-events-none absolute -bottom-5 -right-2 select-none text-4xl italic text-[#d4a359]/70 sm:-bottom-7 sm:-right-4 sm:text-6xl"
              >
                ”
              </span>
            </div>

            <p className="font-elegant-bold mx-auto max-w-3xl pt-1 text-2xl leading-[1.6] text-[#2a1416] sm:text-[1.7rem]">
              {t(UI_LABELS.home.sloganBody)}
            </p>
          </motion.div>
        </div>
      </section>

      <UlosDivider variant="ulos" />

      {/* Filosofi Jabu Bolon Section (Overhauled Centered Composition Over Vektor_Ornamen_Gorga_Batak) */}
      <section className="relative overflow-x-clip bg-[#efe5d5] py-16 text-[#1b1314] sm:py-24">
        <JabuBolonGorgaBackdrop />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
          {/* Centered Architectural Title */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-4xl font-black tracking-tight text-[#1b1314] sm:text-5xl">
              {t(UI_LABELS.home.logoHeading)}
            </h2>
            <div className="mx-auto mt-3 flex items-center justify-center gap-2.5">
              <span className="h-[1.5px] w-12 bg-gradient-to-r from-transparent to-[#9e2a2b]/60" />
              <span className="h-2 w-2 rotate-45 border border-[#d4a359] bg-[#9e2a2b]" />
              <span className="h-[1.5px] w-12 bg-gradient-to-l from-transparent to-[#9e2a2b]/60" />
            </div>
          </motion.div>

          {/* Centered Glowing Emblem Seated Directly Over the Singa-Singa Gorga Medallion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-30 mt-8 flex justify-center py-2"
          >
            <InteractiveLogoPhilosophy align="center" size="lg" />
          </motion.div>

          {/* Balanced Foundation Card Directly Below */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 mt-8"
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

      {/* Three Pillars on Warm Parchment */}
      <section className="relative overflow-hidden bg-[#f6efe4] py-16 text-[#1b1314] sm:py-24">
        <img
          src="/media/Gorga/processed/gorga-01-lineart-crimson.svg"
          alt=""
          width={736}
          height={1042}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 bottom-0 h-[440px] w-auto opacity-[0.18]"
        />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="font-display text-center text-3xl font-bold text-[#1b1314]">
            {t(UI_LABELS.about.pillarsTitle)}
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {UI_LABELS.about.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#9e2a2b]/20 bg-[#fffaf2] p-6 shadow-md"
              >
                <span className="font-mono-editorial text-xs font-bold text-[#9e2a2b]">
                  0{idx + 1}
                </span>
                <h3 className="font-display mt-2 text-xl font-bold text-[#1b1314]">
                  {t(pillar.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3a2a2c]">
                  {t(pillar.desc)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/activities"
              className="inline-flex items-center gap-2 rounded-full bg-[#9e2a2b] px-6 py-3 text-sm font-bold text-[#f5efe6] shadow-lg shadow-[#9e2a2b]/25 transition hover:bg-[#822021]"
            >
              <span>{t(UI_LABELS.home.viewActivitiesCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
