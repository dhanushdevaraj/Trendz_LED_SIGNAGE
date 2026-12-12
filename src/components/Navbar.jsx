import React, { useEffect, useState } from 'react';
import { Menu, X, PhoneCall, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/siteConfig';
import BrandLogo from './BrandLogo';

export default function Navbar({ onQuoteClick }) {
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#works', label: t.nav.works },
    { href: '#customers', label: t.nav.customers },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070709]/92 backdrop-blur-xl border-b border-amber-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
          : 'bg-[#070709]/75 backdrop-blur-md border-b border-white/10'
      }`}
    >
      {/* Subtle top LED accent gradient bar */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#e6007a] via-[#f97316] to-[#fbbf24]"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo compact tagline={t.footer.tagline} />

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-amber-300 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Language Switcher + CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Stylish EN | தமிழ் Switcher */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center rounded-full border border-amber-400/30 bg-[#12121a] p-1 shadow-inner"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-full px-2.5 sm:px-3 py-1 text-xs font-bold tracking-wide transition-all duration-200 ${
                language === 'en'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-400 text-black shadow-[0_0_14px_rgba(249,115,22,0.55)]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="px-1 text-xs text-zinc-600 select-none">
              |
            </span>
            <button
              type="button"
              onClick={() => setLanguage('ta')}
              aria-pressed={language === 'ta'}
              className={`rounded-full px-2.5 sm:px-3 py-1 text-xs font-bold transition-all duration-200 ${
                language === 'ta'
                  ? 'bg-gradient-to-r from-[#e6007a] to-orange-500 text-white shadow-[0_0_14px_rgba(230,0,122,0.55)]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <a
            href={BUSINESS_INFO.primaryPhoneTel}
            className="hidden md:inline-flex lg:hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:border-amber-400/50"
          >
            <PhoneCall className="h-3.5 w-3.5 text-amber-400" />
            <span>{BUSINESS_INFO.primaryPhoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onQuoteClick}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#e6007a] via-orange-500 to-amber-400 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-transform duration-200 hover:scale-[1.03] active:scale-95 whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.nav.getQuote}</span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2 text-zinc-200 hover:border-amber-400/40 hover:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0b0b10]/98 backdrop-blur-xl">
          <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="block rounded-xl px-4 py-2.5 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-amber-300"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-2.5 border-t border-white/10 mt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onQuoteClick();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e6007a] via-orange-500 to-amber-400 px-4 py-3 text-sm font-bold text-white shadow-lg"
              >
                <Sparkles className="h-4 w-4" />
                <span>{t.nav.getQuote}</span>
              </button>
              <a
                href={BUSINESS_INFO.primaryPhoneTel}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-300"
              >
                <PhoneCall className="h-4 w-4" />
                <span>{BUSINESS_INFO.primaryPhoneDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
