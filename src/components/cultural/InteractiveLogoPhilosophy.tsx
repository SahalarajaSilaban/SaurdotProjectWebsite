import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HERO_LOGO_CONFIG, UI_LABELS } from '../../data/siteContent';
import { useLanguage } from '../../context/LanguageContext';

const ClickCursorHint: React.FC<{ hidden: boolean }> = ({ hidden }) => (
  <span
    aria-hidden="true"
    className={`relative z-10 mt-2 block h-11 w-9 transition-opacity duration-300 ${
      hidden ? 'opacity-0' : 'opacity-100'
    }`}
  >
    <span className="cursor-hint-loop absolute left-1/2 top-3 block -translate-x-1/2">
      {/* Click ripple at the cursor tip */}
      <span className="cursor-hint-ripple absolute -left-1 -top-1 block h-5 w-5 rounded-full border-2 border-[#d4a359]" />
      <svg viewBox="0 0 24 24" className="relative block h-7 w-7 drop-shadow-[0_2px_4px_rgba(20,10,12,0.35)]">
        <path
          d="M5 3 L19 11 L12.6 12.7 L9.6 19 Z"
          fill="#0b0708"
          stroke="#d4a359"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  </span>
);

export const InteractiveLogoPhilosophy: React.FC<{
  align?: 'left' | 'center';
  size?: 'md' | 'lg';
}> = ({ align = 'center', size = 'lg' }) => {
  const { t } = useLanguage();
  const narrative = t(UI_LABELS.home.logoSymbolBody);

  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const openCloud = () => {
    setTypedCount(0);
    setIsOpen(true);
  };

  const closeCloud = () => {
    setIsOpen(false);
    setTypedCount(0);
  };

  const toggleCloud = () => {
    if (isOpen) {
      closeCloud();
    } else {
      openCloud();
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= narrative.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 15);

    return () => window.clearInterval(timer);
  }, [isOpen, narrative]);

  const isTypingComplete = typedCount >= narrative.length;

  return (
    <div
      className={`relative inline-flex flex-col ${
        align === 'center' ? 'items-center' : 'items-start'
      }`}
      onMouseEnter={openCloud}
      onMouseLeave={closeCloud}
    >
      {/* Screen-reader & SEO accessible narrative copy */}
      <p className="sr-only">{narrative}</p>

      <button
        type="button"
        onClick={toggleCloud}
        onFocus={openCloud}
        onBlur={closeCloud}
        aria-expanded={isOpen}
        aria-label={t(UI_LABELS.home.logoCloudTitle)}
        className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
      >
        {/* Seamless ambient aura: gradient fades to fully transparent before the element edge, so no square cut is ever visible */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-x-16 -inset-y-12 transition-all duration-500 ${
            isOpen
              ? 'scale-110 opacity-100'
              : 'scale-95 opacity-80 group-hover:scale-105 group-hover:opacity-100'
          }`}
          style={{
            background:
              'radial-gradient(ellipse closest-side, rgba(212,163,89,0.40) 0%, rgba(205,140,70,0.30) 18%, rgba(158,42,43,0.20) 38%, rgba(158,42,43,0.10) 56%, rgba(158,42,43,0.04) 74%, rgba(158,42,43,0) 100%)',
          }}
        />

        <span className="relative z-10 block px-2 py-1">
          <img
            src={HERO_LOGO_CONFIG.houseGorgaDarkSrc}
            alt="Lambang Rumah Bolon & Gorga Saurdot"
            width={1041}
            height={750}
            loading="lazy"
            decoding="async"
            className={`${
              size === 'lg' ? 'h-40 sm:h-48 lg:h-52' : 'h-36 sm:h-44'
            } w-auto select-none object-contain transition-all duration-500 ${
              isOpen
                ? '-translate-y-1 scale-[1.04] drop-shadow-[0_10px_18px_rgba(158,42,43,0.30)]'
                : 'drop-shadow-[0_8px_14px_rgba(27,19,20,0.20)] group-hover:-translate-y-1 group-hover:scale-[1.03]'
            }`}
          />
        </span>

        {/* Looping gold-outlined black cursor: moves up, clicks, returns, repeats */}
        <ClickCursorHint hidden={isOpen} />
      </button>

      {/* Batak-editorial idea cloud popup: explanation text only, typed live */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            role="tooltip"
            className="absolute left-1/2 top-[calc(100%+0.5rem)] z-50 w-[min(90vw,390px)] -translate-x-1/2 lg:left-[calc(100%+1.5rem)] lg:top-1/2 lg:w-[360px] lg:translate-x-0 lg:-translate-y-1/2 xl:w-[410px]"
          >
            {/* Ascending thought-bubble pearls */}
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.03 }}
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 left-1/2 h-2.5 w-2.5 -translate-x-5 rounded-full border border-[#d4a359] bg-[#241013] shadow-md lg:-left-8 lg:top-1/2 lg:translate-x-0 lg:translate-y-4"
            />
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.07 }}
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 left-1/2 h-3.5 w-3.5 -translate-x-1 rounded-full border border-[#d4a359] bg-[#241013] shadow-md lg:-left-5 lg:top-1/2 lg:translate-x-0 lg:translate-y-1"
            />
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.11 }}
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 h-5 w-5 translate-x-3 rounded-full border-2 border-[#d4a359] bg-[#241013] shadow-md lg:-left-2.5 lg:top-1/2 lg:translate-x-0 lg:-translate-y-3"
            />

            {/* Sculpted cloud crown puffs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3.5 left-8 right-8 flex items-end justify-around"
            >
              <span className="h-7 w-16 rounded-t-full border-x border-t border-[#d4a359]/60 bg-[#231014]" />
              <span className="-mx-3 h-9 w-24 rounded-t-full border-x border-t border-[#d4a359]/75 bg-[#200e12]" />
              <span className="h-6 w-16 rounded-t-full border-x border-t border-[#d4a359]/60 bg-[#231014]" />
            </div>

            <div className="relative overflow-hidden rounded-[2.2rem] border-2 border-[#d4a359]/75 bg-gradient-to-br from-[#241014] via-[#190b0e] to-[#2c1217] p-6 text-left text-[#f7efe4] shadow-[0_24px_50px_rgba(20,8,10,0.48),0_0_28px_rgba(212,163,89,0.22)] sm:p-7">
              <img
                src="/media/Gorga/processed/gorga-05-simetris-cream.svg"
                alt=""
                width={1210}
                height={1713}
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-8 h-48 w-auto select-none object-contain opacity-[0.09]"
              />

              {/* Zero-CLS live typewriter narrative */}
              <div className="relative text-sm leading-[1.75] text-[#f7efe4]/95 sm:text-[15px]">
                <span aria-hidden="true" className="invisible block select-none">
                  {narrative}
                </span>
                <span className="absolute inset-0 block">
                  {narrative.slice(0, typedCount)}
                  <span
                    aria-hidden="true"
                    className={`ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] bg-[#f0c775] ${
                      isTypingComplete ? 'animate-pulse opacity-65' : 'opacity-100'
                    }`}
                  />
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
