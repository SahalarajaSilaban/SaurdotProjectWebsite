import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { CONTACT_INFO, HERO_LOGO_CONFIG, UI_LABELS } from '../../data/siteContent';
import { UlosDivider } from '../cultural/BatakMotifs';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-[#140a0c] text-[#f5efe6]">
      <UlosDivider variant="gorga" />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="flex flex-col items-start">
          <img
            src={HERO_LOGO_CONFIG.navbarLogoSrc}
            alt="SAURDOT Satahi Saoloan"
            width={580}
            height={180}
            loading="lazy"
            decoding="async"
            className="h-auto w-60 object-contain sm:w-72 md:w-[290px]"
          />
          <p className="font-mono-editorial mt-5 pl-1 text-xs tracking-wider text-[#d4a359]">
            SMAN 2 LINTONGNIHUTA • EST. 2025
          </p>
        </div>

        <div className="space-y-3">
          <p className="font-mono-editorial text-xs font-bold uppercase tracking-[0.2em] text-[#d4a359]">
            Navigasi / Navigation
          </p>
          <ul className="space-y-2 text-sm text-[#f5efe6]/80">
            <li>
              <Link to="/" className="transition hover:text-[#f5efe6]">
                {t(UI_LABELS.nav.home)}
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition hover:text-[#f5efe6]">
                {t(UI_LABELS.nav.about)}
              </Link>
            </li>
            <li>
              <Link to="/activities" className="transition hover:text-[#f5efe6]">
                {t(UI_LABELS.nav.activities)}
              </Link>
            </li>
            <li>
              <Link to="/members" className="transition hover:text-[#f5efe6]">
                {t(UI_LABELS.nav.members)}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-[#f5efe6]">
                {t(UI_LABELS.nav.contact)}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <p className="font-mono-editorial text-xs font-bold uppercase tracking-[0.2em] text-[#d4a359]">
            {t(UI_LABELS.nav.contact)}
          </p>
          <div className="space-y-2.5 text-sm text-[#f5efe6]/80">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-2.5 transition hover:text-[#f5efe6]"
            >
              <Mail className="h-4 w-4 text-[#d4a359]" />
              <span>{CONTACT_INFO.email}</span>
            </a>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 transition hover:text-[#f5efe6]"
            >
              <Instagram className="h-4 w-4 text-[#d4a359]" />
              <span>{CONTACT_INFO.instagramHandle}</span>
            </a>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d4a359]" />
              <span>{CONTACT_INFO.base}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#f5efe6]/10 px-4 py-5">
        <p className="mx-auto flex max-w-6xl items-center justify-center text-center text-xs text-[#f5efe6]/65">
          © 2026 Saurdot Social Project · Built by Sahalaraja
        </p>
      </div>
    </footer>
  );
};
