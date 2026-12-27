import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface MotifProps {
  className?: string;
}

export type DividerVariant = 'ulos' | 'gorga' | 'double';

/**
 * Section divider powered by Saurdot's real Batak Gorga & Ulos ornaments
 * from `public/media/Gorga/Ornamen Pembatas/`.
 */
export const UlosDivider: React.FC<{
  variant?: DividerVariant;
  className?: string;
}> = ({ variant = 'ulos', className = '' }) => {
  if (variant === 'gorga') {
    return (
      <div
        className={`relative w-full overflow-hidden border-y border-[#1b1314]/20 bg-black ${className}`}
        aria-hidden="true"
      >
        <div
          className="h-9 w-full bg-repeat-x bg-[length:auto_100%] sm:h-11"
          style={{
            backgroundImage: "url('/media/Gorga/processed/divider-gorga-horizontal.svg')",
          }}
        />
      </div>
    );
  }

  if (variant === 'double') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#1a0c0e] py-1 ${className}`}
        aria-hidden="true"
      >
        <div
          className="h-10 w-full bg-repeat-x bg-[length:auto_100%] opacity-95 sm:h-12"
          style={{
            backgroundImage: "url('/media/Gorga/processed/divider-ulos-band.svg')",
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden border-y border-[#d4a359]/30 bg-[#f5efe6] py-0.5 ${className}`}
      aria-hidden="true"
    >
      <div
        className="h-8 w-full bg-repeat-x bg-[length:auto_100%] sm:h-10"
        style={{
          backgroundImage: "url('/media/Gorga/processed/divider-ulos-band.svg')",
        }}
      />
    </div>
  );
};

export const RumahBolonEmblem: React.FC<MotifProps> = ({ className = 'w-10 h-8' }) => (
  <svg
    viewBox="0 0 120 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 14C28 32 45 35 60 35C75 35 92 32 112 14L96 52H24L8 14Z"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path
      d="M20 26C36 39 48 42 60 42C72 42 84 39 100 26"
      stroke="#d4a359"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M46 52V36L60 22L74 36V52"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="60" cy="40" r="4" fill="#b83a3a" />
    <path
      d="M32 52V64M48 52V64M72 52V64M88 52V64M24 64H96"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Uses the user's real Gorga symmetric lineart SVG from `Ornamen Tambahan & Desain`.
 */
export const GorgaBackdrop: React.FC<{
  tone?: 'cream' | 'crimson' | 'gold';
  className?: string;
}> = ({ tone = 'cream', className = 'w-full h-full' }) => {
  const srcMap = {
    cream: '/media/Gorga/processed/gorga-05-simetris-cream.svg',
    crimson: '/media/Gorga/processed/gorga-05-simetris-crimson.svg',
    gold: '/media/Gorga/processed/gorga-01-lineart-gold.svg',
  };

  return (
    <img
      src={srcMap[tone]}
      alt=""
      width={tone === 'gold' ? 736 : 1210}
      height={tone === 'gold' ? 1042 : 1713}
      loading="lazy"
      decoding="async"
      aria-hidden="true"
      className={`pointer-events-none select-none object-contain ${className}`}
    />
  );
};

/**
 * Symmetrical Batak Gorga scroll flourish ornament for crowning & underlining editorial highlights.
 */
export const SloganFlourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`mx-auto h-6 w-56 sm:h-7 sm:w-72 ${className}`}
  >
    <path
      d="M14 16H122C134 16 140 6 150 6C158 6 162 13 156 18C151 22 144 18 147 13"
      stroke="#9e2a2b"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M346 16H238C226 16 220 6 210 6C202 6 198 13 204 18C209 22 216 18 213 13"
      stroke="#9e2a2b"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M66 22H132C142 22 148 27 156 26M294 22H228C218 22 212 27 204 26"
      stroke="#c8923b"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M180 3L190 16L180 29L170 16L180 3Z"
      fill="#9e2a2b"
      stroke="#d4a359"
      strokeWidth="1.5"
    />
    <circle cx="180" cy="16" r="2.6" fill="#fffaf2" />
  </svg>
);

const GorgaCornerScroll: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const transformMap = {
    tl: '',
    tr: '-scale-x-100',
    bl: '-scale-y-100',
    br: '-scale-x-100 -scale-y-100',
  };
  const posMap = {
    tl: '-left-1.5 -top-1.5',
    tr: '-right-1.5 -top-1.5',
    bl: '-bottom-1.5 -left-1.5',
    br: '-bottom-1.5 -right-1.5',
  };
  return (
    <svg
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 h-5 w-5 ${posMap[position]} ${transformMap[position]}`}
    >
      <path d="M1 25V5C1 2.79 2.79 1 5 1H25" stroke="#d4a359" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M3 19C3 9 9 3 19 3C14 3 9 6 9 11C9 14.2 11.8 16 14.2 14.5C15.8 13.5 15.6 11 13.6 10.6"
        stroke="#e60014"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="5.5" cy="5.5" r="2.2" fill="#f5efe6" stroke="#140b0c" strokeWidth="1" />
    </svg>
  );
};

/**
 * Special CTA button framed on all 4 sides with authentic Batak Gorga carvings
 * (`divider-gorga-horizontal.svg` + `divider-gorga-vertical.svg`) and Gorga spiral corner flourishes.
 */
export const GorgaOutlinedButton: React.FC<{
  to: string;
  children: React.ReactNode;
  className?: string;
}> = ({ to, children, className = '' }) => (
  <Link
    to={to}
    className={`group relative inline-flex items-center justify-center rounded-xl bg-[#0e0708] p-[9px] shadow-xl shadow-[#7a1f22]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-[#9e2a2b]/35 ${className}`}
  >
    {/* Top & Bottom Authentic Carved Batak Gorga Rails */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-[9px] top-0 h-[9px] bg-repeat-x bg-[length:auto_100%]"
      style={{
        backgroundImage: "url('/media/Gorga/processed/divider-gorga-horizontal.svg')",
      }}
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-[9px] bottom-0 h-[9px] -scale-y-100 bg-repeat-x bg-[length:auto_100%]"
      style={{
        backgroundImage: "url('/media/Gorga/processed/divider-gorga-horizontal.svg')",
      }}
    />

    {/* Left & Right Authentic Carved Batak Gorga Rails */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-[9px] left-0 w-[9px] bg-repeat-y bg-[length:100%_auto]"
      style={{
        backgroundImage: "url('/media/Gorga/processed/divider-gorga-vertical.svg')",
      }}
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-[9px] right-0 w-[9px] -scale-x-100 bg-repeat-y bg-[length:100%_auto]"
      style={{
        backgroundImage: "url('/media/Gorga/processed/divider-gorga-vertical.svg')",
      }}
    />

    {/* Four Carved Batak Gorga Corner Spiral Medallions */}
    <GorgaCornerScroll position="tl" />
    <GorgaCornerScroll position="tr" />
    <GorgaCornerScroll position="bl" />
    <GorgaCornerScroll position="br" />

    {/* Inner Button Surface */}
    <span className="relative z-10 inline-flex items-center gap-2.5 rounded-[5px] border border-[#d4a359]/65 bg-[#fffaf2] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#7d181b] transition-colors duration-300 group-hover:bg-[#8e2022] group-hover:text-[#f5efe6] sm:px-8 sm:py-3.5 sm:text-sm">
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </span>
  </Link>
);

/**
 * Centered multi-layered Batak Gorga composition built from `Vektor_Ornamen_Gorga_Batak`
 * (`gorga-singa-medallion-crimson.svg` + `gorga-singa-medallion-gold.svg`) paired with symmetrical flanking Gorga wings.
 */
export const JabuBolonGorgaBackdrop: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
    {/* Soft Sunlit Parchment Center Glow */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(circle at 50% 48%, rgba(255, 251, 244, 0.78) 0%, rgba(239, 229, 213, 0.15) 54%, rgba(226, 210, 187, 0.45) 100%)',
      }}
    />

    {/* Concentric Outer Gold Gorga Medallion Echo (Dead-Center) */}
    <img
      src="/media/Gorga/processed/gorga-singa-medallion-gold.svg"
      alt=""
      width={626}
      height={626}
      loading="lazy"
      decoding="async"
      className="absolute left-1/2 top-1/2 h-[680px] w-[680px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.14] sm:h-[860px] sm:w-[860px]"
    />

    {/* Primary Centered Crimson Singa-Singa Gorga Medallion (`Vektor_Ornamen_Gorga_Batak`) */}
    <img
      src="/media/Gorga/processed/gorga-singa-medallion-crimson.svg"
      alt=""
      width={626}
      height={626}
      loading="lazy"
      decoding="async"
      className="absolute left-1/2 top-1/2 h-[520px] w-[520px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.26] sm:h-[680px] sm:w-[680px] lg:h-[760px] lg:w-[760px]"
    />

    {/* Symmetrical Left & Right Wing Medallions + Lineart Framing */}
    <img
      src="/media/Gorga/processed/gorga-singa-medallion-crimson.svg"
      alt=""
      width={626}
      height={626}
      loading="lazy"
      decoding="async"
      className="absolute -left-36 top-1/2 hidden h-[440px] w-[440px] max-w-none -translate-y-1/2 object-contain opacity-[0.16] md:block lg:-left-28"
    />
    <img
      src="/media/Gorga/processed/gorga-singa-medallion-crimson.svg"
      alt=""
      width={626}
      height={626}
      loading="lazy"
      decoding="async"
      className="absolute -right-36 top-1/2 hidden h-[440px] w-[440px] max-w-none -translate-y-1/2 -scale-x-100 object-contain opacity-[0.16] md:block lg:-right-28"
    />
    <img
      src="/media/Gorga/processed/gorga-01-lineart-gold.svg"
      alt=""
      width={736}
      height={1042}
      loading="lazy"
      decoding="async"
      className="absolute left-6 top-6 hidden h-[240px] w-auto object-contain opacity-[0.22] xl:block"
    />
    <img
      src="/media/Gorga/processed/gorga-01-lineart-gold.svg"
      alt=""
      width={736}
      height={1042}
      loading="lazy"
      decoding="async"
      className="absolute right-6 top-6 hidden h-[240px] w-auto -scale-x-100 object-contain opacity-[0.22] xl:block"
    />
  </div>
);
