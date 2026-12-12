import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_LABELS } from '../data/siteContent';
import { GorgaBackdrop, UlosDivider } from '../components/cultural/BatakMotifs';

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
              {t(UI_LABELS.home.rumahBolonBody)}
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

      {/* Three Pillars on Warm Sandstone */}
      <section className="relative overflow-hidden bg-[#efe5d5] py-16 text-[#1b1314] sm:py-24">
        <img
          src="/media/Gorga/processed/gorga-01-lineart-crimson.svg"
          alt=""
          width={736}
          height={1042}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 bottom-0 h-[440px] w-auto opacity-[0.07]"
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
