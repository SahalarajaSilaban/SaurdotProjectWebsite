import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Calendar, X } from 'lucide-react';
import type { ActivityItem } from '../../data/activities';
import { useLanguage } from '../../context/LanguageContext';
import { UI_LABELS } from '../../data/siteContent';

interface ActivityGalleryModalProps {
  activity: ActivityItem | null;
  onClose: () => void;
}

export const ActivityGalleryModal: React.FC<ActivityGalleryModalProps> = ({
  activity,
  onClose,
}) => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [activity?.id]);

  useEffect(() => {
    if (!activity) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % activity.photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + activity.photos.length) % activity.photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activity, onClose]);

  if (!activity) return null;

  const currentPhoto = activity.photos[activeIndex] ?? activity.photos[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t(activity.title)}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#d4a359]/30 bg-[#140d0f] p-5 text-[#f5efe6] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#f5efe6]/10 pb-4">
          <div>
            <span className="font-mono-editorial text-xs uppercase tracking-[0.2em] text-[#d4a359]">
              {t(activity.categoryLabel)}
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#f5efe6] sm:text-3xl">
              {t(activity.title)}
            </h2>
            <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#f5efe6]/70">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#b83a3a]" />
                {t(activity.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#b83a3a]" />
                {activity.location}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#f5efe6]/20 bg-[#1d1215] p-2 text-[#f5efe6]/80 transition hover:border-[#b83a3a] hover:text-[#f5efe6]"
            aria-label={t(UI_LABELS.activities.close)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Main Photo Stage */}
          <div className="space-y-3 lg:col-span-8">
            <div className="relative overflow-hidden rounded-2xl border border-[#f5efe6]/10 bg-black">
              <img
                src={currentPhoto.src}
                alt={t(currentPhoto.caption)}
                width={1600}
                height={1000}
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />

              {activity.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + activity.photos.length) % activity.photos.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/65 p-2 text-[#f5efe6] transition hover:bg-[#b83a3a]"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % activity.photos.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/65 p-2 text-[#f5efe6] transition hover:bg-[#b83a3a]"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div className="font-mono-editorial absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs text-[#f5efe6]">
                {activeIndex + 1} / {activity.photos.length}
              </div>
            </div>

            <p className="text-sm text-[#f5efe6]/80">{t(currentPhoto.caption)}</p>

            {/* Thumbnails */}
            {activity.photos.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {activity.photos.map((photo, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      idx === activeIndex
                        ? 'border-[#d4a359]'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo.thumbSrc}
                      alt={t(photo.caption)}
                      width={160}
                      height={112}
                      loading="lazy"
                      decoding="async"
                      className="h-14 w-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contextual Story Sidebar */}
          <div className="flex flex-col justify-between space-y-4 rounded-2xl border border-[#d4a359]/20 bg-[#1c1215] p-5 lg:col-span-4">
            <div className="space-y-3">
              <h3 className="font-mono-editorial text-xs font-bold uppercase tracking-[0.2em] text-[#d4a359]">
                SAURDOT NEWS • CONTEXT
              </h3>
              <p className="text-sm leading-relaxed text-[#f5efe6]/85">
                {t(activity.story)}
              </p>
            </div>

            {activity.quote && (
              <blockquote className="border-l-2 border-[#b83a3a] pl-3 font-display text-sm italic text-[#d4a359]">
                {t(activity.quote)}
              </blockquote>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
