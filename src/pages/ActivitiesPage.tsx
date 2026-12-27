import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Images, MapPin } from 'lucide-react';
import { ACTIVITIES_DATA, type ActivityCategory, type ActivityItem } from '../data/activities';
import { useLanguage } from '../context/LanguageContext';
import { UI_LABELS } from '../data/siteContent';
import { ActivityGalleryModal } from '../components/activities/ActivityGalleryModal';
import { UlosDivider } from '../components/cultural/BatakMotifs';

export const ActivitiesPage: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | ActivityCategory>('all');
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);

  const categories: { key: 'all' | ActivityCategory; label: { id: string; en: string } }[] = [
    { key: 'all', label: UI_LABELS.activities.allFilter },
    { key: 'education', label: { id: 'Edukasi & Sekolah', en: 'Education & School' } },
    { key: 'social', label: { id: 'Sosial & Pelayanan', en: 'Social & Outreach' } },
  ];

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? ACTIVITIES_DATA
        : ACTIVITIES_DATA.filter((item) => item.category === filter),
    [filter]
  );

  return (
    <div className="min-h-screen bg-[#f6efe4] pt-16 text-[#1b1314]">
      {/* Warm Cultural Header with Custom bgKegiatan Gorga Backdrop */}
      <section className="relative overflow-hidden bg-[#f6efe4] pb-12 pt-16">
        <img
          src="/media/Gorga/Ornamen Tambahan & Desain/bgKegiatan.png"
          alt=""
          width={1707}
          height={576}
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-right opacity-95"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f6efe4]/55 via-[#f6efe4]/20 to-transparent"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <span className="font-mono-editorial text-xs font-bold uppercase tracking-[0.24em] text-[#9e2a2b]">
            {t(UI_LABELS.activities.pageTag)}
          </span>
          <h1 className="font-display mt-2 text-2xl font-black tracking-tight text-[#1b1314] sm:text-4xl md:whitespace-nowrap lg:text-[2.75rem]">
            {t(UI_LABELS.activities.pageTitle)}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3a2a2c]">
            {t(UI_LABELS.activities.pageDesc)}
          </p>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setFilter(cat.key)}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition sm:text-sm ${
                  filter === cat.key
                    ? 'bg-[#9e2a2b] text-[#f5efe6] shadow-md shadow-[#9e2a2b]/25'
                    : 'border border-[#9e2a2b]/30 bg-[#fffaf2] text-[#2d2123] hover:border-[#9e2a2b] hover:text-[#9e2a2b]'
                }`}
              >
                {t(cat.label)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <UlosDivider variant="gorga" />

      {/* Activities Catalog Grid on Warm Ivory Backdrop */}
      <section className="relative bg-[#efe5d5] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {filtered.map((activity, index) => (
              <motion.article
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => setSelectedActivity(activity)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#9e2a2b]/20 bg-[#fffaf2] shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#9e2a2b]/50 hover:shadow-2xl"
              >
                {/* Photo Collage Header */}
                <div className="relative overflow-hidden">
                  <img
                    src={activity.coverThumb}
                    srcSet={`${activity.coverThumb} 720w, ${activity.coverImage} 1600w`}
                    sizes="(max-width: 768px) 94vw, 540px"
                    alt={t(activity.title)}
                    width={720}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                  <span className="font-mono-editorial absolute left-3 top-3 rounded-full bg-[#1a0c0e]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f3d194] backdrop-blur-sm">
                    {t(activity.categoryLabel)}
                  </span>

                  <span className="font-mono-editorial absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#9e2a2b] px-3 py-1 text-[11px] font-bold text-[#f5efe6] shadow">
                    <Images className="h-3.5 w-3.5" />
                    {activity.photos.length} {t(UI_LABELS.activities.photosCount)}
                  </span>
                </div>

                {/* Multi-photo strip preview */}
                {activity.photos.length > 1 && (
                  <div className="grid grid-cols-4 gap-1 bg-[#1b0e10] p-1.5">
                    {activity.photos
                      .filter((p) => p.src !== activity.coverImage)
                      .slice(0, 4)
                      .map((photo, idx) => (
                      <img
                        key={idx}
                        src={photo.thumbSrc}
                        alt={t(photo.caption)}
                        width={360}
                        height={225}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full rounded-sm object-cover opacity-90 transition group-hover:opacity-100"
                      />
                    ))}
                  </div>
                )}

                {/* Brief Contextual Description */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-3 text-xs text-[#6b4f52]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#9e2a2b]" />
                        {t(activity.date)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#9e2a2b]" />
                        {activity.location}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-[#1b1314] transition group-hover:text-[#9e2a2b]">
                      {t(activity.title)}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#3a2a2c]">
                      {t(activity.shortDescription)}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#9e2a2b]/15 pt-3">
                    <span className="font-mono-editorial text-xs font-bold uppercase tracking-wider text-[#9e2a2b] group-hover:underline">
                      {t(UI_LABELS.activities.openGallery)} →
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ActivityGalleryModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
      />
    </div>
  );
};
