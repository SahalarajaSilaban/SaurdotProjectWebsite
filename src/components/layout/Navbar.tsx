import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { HERO_LOGO_CONFIG, UI_LABELS } from '../../data/siteContent';

export const Navbar: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { to: '/', label: t(UI_LABELS.nav.home) },
    { to: '/about', label: t(UI_LABELS.nav.about) },
    { to: '/activities', label: t(UI_LABELS.nav.activities) },
    { to: '/members', label: t(UI_LABELS.nav.members) },
    { to: '/contact', label: t(UI_LABELS.nav.contact) },
  ];

  const solidHeader = !isHome || scrolled || menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        solidHeader
          ? 'border-b border-[#d4a359]/25 bg-[#180c0e]/92 shadow-lg shadow-black/30 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#2b0e11]/75 via-[#2b0e11]/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
        <Link
          to="/"
          className="group flex items-center transition-opacity hover:opacity-90"
          aria-label="SAURDOT Satahi Saoloan Home"
        >
          <img
            src={HERO_LOGO_CONFIG.navbarLogoSrc}
            alt="SAURDOT Satahi Saoloan"
            width={580}
            height={180}
            decoding="async"
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-11"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#b83a3a] text-[#f5efe6] shadow-sm shadow-[#b83a3a]/40'
                    : 'text-[#f5efe6]/90 hover:bg-[#f5efe6]/15 hover:text-[#f5efe6]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={toggleLang}
            className="ml-3 inline-flex items-center gap-1.5 rounded-full border border-[#d4a359]/50 bg-[#170c0e]/80 px-3 py-1.5 text-xs font-semibold tracking-wider text-[#f3d194] transition hover:border-[#d4a359] hover:bg-[#d4a359]/15"
            aria-label="Toggle Language"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'id' ? 'ID' : 'EN'}</span>
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 rounded-full border border-[#d4a359]/50 bg-[#170c0e]/85 px-2.5 py-1 text-xs font-semibold text-[#f3d194]"
            aria-label="Toggle Language"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang.toUpperCase()}</span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-lg border border-[#f5efe6]/20 bg-[#170c0e]/80 p-2 text-[#f5efe6]"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="border-t border-[#b83a3a]/25 bg-[#160b0d]/95 px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#b83a3a] text-[#f5efe6]'
                      : 'text-[#f5efe6]/85 hover:bg-[#f5efe6]/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
