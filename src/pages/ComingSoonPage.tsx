import React from 'react';
import { Instagram } from 'lucide-react';
import { CONTACT_INFO, HERO_LOGO_CONFIG } from '../data/siteContent';

export const ComingSoonPage: React.FC = () => {
  return (
    <div
      className="relative flex h-screen w-full items-center justify-center overflow-hidden px-4 select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #f2e4d3 0%, #dfb89b 28%, #a63d3c 66%, #591619 100%)',
      }}
    >
      {/* Blurred Atmospheric Batak Gorga Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden scale-105 blur-[7px]"
      >
        <img
          src="/media/Gorga/processed/gorga-05-simetris-cream.svg"
          alt=""
          width={1210}
          height={1713}
          decoding="async"
          className="absolute left-1/2 top-1/2 h-[92vh] w-auto -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.26]"
        />
        <img
          src="/media/Gorga/processed/gorga-01-lineart-gold.svg"
          alt=""
          width={736}
          height={1042}
          decoding="async"
          className="absolute -left-16 top-1/2 hidden h-[86vh] w-auto -translate-y-1/2 object-contain opacity-[0.34] md:block"
        />
        <img
          src="/media/Gorga/processed/gorga-01-lineart-gold.svg"
          alt=""
          width={736}
          height={1042}
          decoding="async"
          className="absolute -right-16 top-1/2 hidden h-[86vh] w-auto -translate-y-1/2 -scale-x-100 object-contain opacity-[0.34] md:block"
        />
        <img
          src="/media/Gorga/processed/gorga-singa-medallion-crimson.svg"
          alt=""
          width={626}
          height={626}
          decoding="async"
          className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.22]"
        />
      </div>

      {/* Frosted Glass Veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#1a0b0e]/28 backdrop-blur-md"
      />

      {/* Centered Content: Golden Jabu Bolon Emblem + Coming Soon + Instagram Button */}
      <main className="relative z-10 flex w-full max-w-md flex-col items-center rounded-3xl border border-[#f5efe6]/30 bg-[#f6efe4]/82 px-8 py-11 text-center shadow-[0_28px_70px_rgba(20,8,10,0.45)] backdrop-blur-xl sm:px-12 sm:py-14">
        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-14 -inset-y-10"
            style={{
              background:
                'radial-gradient(ellipse closest-side, rgba(212,163,89,0.40) 0%, rgba(205,140,70,0.28) 20%, rgba(158,42,43,0.16) 44%, rgba(158,42,43,0) 100%)',
            }}
          />
          <img
            src={HERO_LOGO_CONFIG.houseGorgaDarkSrc}
            alt="SAURDOT — Satahi Saoloan"
            width={1041}
            height={750}
            fetchPriority="high"
            decoding="sync"
            className="relative z-10 h-40 w-auto object-contain drop-shadow-[0_10px_18px_rgba(27,19,20,0.24)] sm:h-48"
          />
        </div>

        <h1 className="font-slogan mt-5 py-1 text-5xl font-bold italic leading-tight tracking-wide text-[#1b1314] sm:text-6xl">
          Coming Soon!!
        </h1>

        <a
          href={CONTACT_INFO.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#d4a359]/70 bg-[#9e2a2b] px-7 py-3 text-sm font-bold tracking-wide text-[#f5efe6] shadow-lg shadow-[#7a1f22]/30 transition duration-300 hover:-translate-y-0.5 hover:bg-[#822021] hover:shadow-xl"
        >
          <Instagram className="h-4 w-4 text-[#f3cb7a]" />
          <span>{CONTACT_INFO.instagramHandle}</span>
        </a>
      </main>
    </div>
  );
};
