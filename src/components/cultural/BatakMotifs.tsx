import React from 'react';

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
