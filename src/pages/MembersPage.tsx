import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MEMBERS_DATA, type MemberGeneration, type MemberItem } from '../data/members';
import { useLanguage } from '../context/LanguageContext';
import { UI_LABELS } from '../data/siteContent';
import { UlosDivider } from '../components/cultural/BatakMotifs';

const MemberCard: React.FC<{ member: MemberItem; index: number }> = ({ member, index }) => {
  const { t } = useLanguage();
  const [photoIdx, setPhotoIdx] = useState(0);
  const currentSrc = member.photos[photoIdx] ?? member.photos[0];
  const isPlaceholder = currentSrc.includes('member-placeholder.svg');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 4) * 0.05 }}
      className="group relative flex h-full flex-col items-center"
    >
      {/* Subtle Lanyard Strap & Clasp */}
      <div className="h-6 w-8 shrink-0 rounded-t-sm bg-gradient-to-b from-[#7a1f22] to-[#b83a3a] opacity-90" />
      <div className="z-10 -mt-1 h-3 w-5 shrink-0 rounded-full border-2 border-[#d4a359] bg-[#1a0c0e]" />

      {/* ID Card Frame */}
      <div className="-mt-1.5 flex w-full flex-1 flex-col overflow-hidden rounded-2xl border border-[#9e2a2b]/20 bg-[#fffaf2] p-3.5 text-[#1b1314] shadow-xl transition duration-300 group-hover:-translate-y-1.5">
        <div className="mx-auto mb-3 h-2.5 w-14 shrink-0 rounded-full bg-[#1b1314]/15" />

        <div className="relative overflow-hidden rounded-xl bg-[#1b0e10]">
          <img
            src={currentSrc}
            alt={member.name}
            width={1000}
            height={1250}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="font-mono-editorial absolute right-2.5 top-2.5 rounded-full bg-[#180c0e]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f3d194]">
            {member.cohortLabel}
          </span>

          {/* Photo switcher dots when member has multiple photos */}
          {member.photos.length > 1 && (
            <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/60 px-2.5 py-1 backdrop-blur-sm">
              {member.photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPhotoIdx(idx)}
                  aria-label={`Photo ${idx + 1} of ${member.name}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === photoIdx ? 'w-5 bg-[#d4a359]' : 'w-2 bg-white/60 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-1 flex-col justify-between px-1 pb-2 text-center">
          <div>
            <h3 className="font-display flex min-h-[3rem] items-center justify-center text-lg font-black leading-snug tracking-tight text-[#1b1314] xl:text-xl">
              {member.name}
            </h3>
            <p className="mt-1 text-sm font-bold text-[#9e2a2b]">{t(member.role)}</p>
            {isPlaceholder && (
              <p className="mt-1.5 text-[11px] text-[#6b4f52]">{t(UI_LABELS.members.gen2Soon)}</p>
            )}
          </div>
          <p className="font-mono-editorial mt-3 text-[10px] uppercase tracking-[0.22em] text-[#1b1314]/55">
            Saurdot • Satahi • Saoloan
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export const MembersPage: React.FC = () => {
  const { t } = useLanguage();
  const [genFilter, setGenFilter] = useState<'all' | MemberGeneration>('all');

  const gen1Members = MEMBERS_DATA.filter((m) => m.generation === '1.0');
  const gen2Members = MEMBERS_DATA.filter((m) => m.generation === '2.0');

  return (
    <div className="min-h-screen bg-[#f6efe4] pt-16 text-[#1b1314]">
      {/* Warm Cultural Header with Custom bgAnggota Gorga Pattern */}
      <section className="relative overflow-hidden bg-[#f6efe4] pb-12 pt-16">
        <img
          src="/media/Gorga/Ornamen Tambahan & Desain/bgAnggota.png"
          alt=""
          width={1527}
          height={640}
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center opacity-75 mix-blend-multiply contrast-[1.12]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f6efe4]/68 via-[#f6efe4]/30 to-transparent"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <span className="font-mono-editorial text-xs font-bold uppercase tracking-[0.24em] text-[#9e2a2b]">
            {t(UI_LABELS.members.pageTag)}
          </span>
          <h1 className="font-display mt-2 max-w-3xl text-4xl font-black text-[#1b1314] sm:text-5xl">
            {t(UI_LABELS.members.pageTitle)}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3a2a2c]">
            {t(UI_LABELS.members.pageDesc)}
          </p>

          {/* Generation Switcher */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {[
              { key: 'all' as const, label: t(UI_LABELS.members.genAll) },
              { key: '1.0' as const, label: 'Saurdot 1.0 (XII)' },
              { key: '2.0' as const, label: 'Saurdot 2.0 (XIII)' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setGenFilter(tab.key)}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition sm:text-sm ${
                  genFilter === tab.key
                    ? 'bg-[#9e2a2b] text-[#f5efe6] shadow-md shadow-[#9e2a2b]/25'
                    : 'border border-[#9e2a2b]/30 bg-[#fffaf2] text-[#2d2123] hover:border-[#9e2a2b] hover:text-[#9e2a2b]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <UlosDivider variant="ulos" />

      {/* Saurdot 1.0 Section (Rich Burgundy-Charcoal Band with Gold Gorga Accent) */}
      {(genFilter === 'all' || genFilter === '1.0') && (
        <section className="relative overflow-hidden bg-[#211013] py-16 text-[#f5efe6]">
          <img
            src="/media/Gorga/processed/gorga-01-lineart-gold.svg"
            alt=""
            width={736}
            height={1042}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-12 h-[540px] w-auto opacity-[0.09]"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#d4a359]/25 pb-4">
              <h2 className="font-display text-3xl font-black text-[#f5efe6]">
                {t(UI_LABELS.members.gen1Title)}
              </h2>
              <span className="font-mono-editorial text-xs uppercase tracking-[0.2em] text-[#d4a359]">
                {gen1Members.length} Members • Angkatan XII
              </span>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {gen1Members.map((member, index) => (
                <MemberCard key={member.id} member={member} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {genFilter === 'all' && <UlosDivider variant="gorga" />}

      {/* Saurdot 2.0 Section (Warm Sandstone Light Band with Crimson Simetris Gorga) */}
      {(genFilter === 'all' || genFilter === '2.0') && (
        <section className="relative overflow-hidden bg-[#efe5d5] py-16 text-[#1b1314]">
          <img
            src="/media/Gorga/processed/gorga-05-simetris-crimson.svg"
            alt=""
            width={1210}
            height={1713}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-16 h-[560px] w-auto opacity-[0.07]"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#9e2a2b]/20 pb-4">
              <h2 className="font-display text-3xl font-black text-[#1b1314]">
                {t(UI_LABELS.members.gen2Title)}
              </h2>
              <span className="font-mono-editorial text-xs uppercase tracking-[0.2em] text-[#9e2a2b]">
                {gen2Members.length} Members • Angkatan XIII
              </span>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {gen2Members.map((member, index) => (
                <MemberCard key={member.id} member={member} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
