import React, { useState } from 'react';
import { ArrowRight, MapPin, PhoneCall, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/siteConfig';

export default function HeroSection() {
  const { t, isTamil } = useLanguage();
  const [activeVisual, setActiveVisual] = useState('signboard');

  const visuals = {
    signboard: {
      src: BUSINESS_INFO.brandImages.signboard,
      alt: 'tReNdZ LED Signage & Flex Printing illuminated shop signboard in Dharmapuri',
      badge: t.hero.referenceTag,
    },
    storefront: {
      src: BUSINESS_INFO.brandImages.storefront,
      alt: 'tReNdZ LED Signage and Flex Printing vibrant studio banner display',
      badge: 'Flex & 3D LED',
    },
    tn29: {
      src: '/images/work/tn29-illuminated.jpg',
      alt: 'I Love TN 29 illuminated landmark signage crafted by tReNdZ Dharmapuri',
      badge: 'I ❤️ TN 29',
    },
  };

  const current = visuals[activeVisual];

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-66px)] flex items-center overflow-hidden bg-[#070709] py-14 sm:py-20"
    >
      {/* Background geometric golden pattern & ambient LED glows inspired by tReNdZ signboard */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 trendz-geo-pattern opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-28 h-[420px] w-[420px] rounded-full bg-orange-500/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[460px] w-[460px] rounded-full bg-[#e6007a]/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-amber-400/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-amber-300 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#e6007a]" />
            <span>{t.hero.badge}</span>
          </div>

          <h1
            className={`font-display font-black tracking-tight text-white led-text-glow ${
              isTamil
                ? 'text-3xl sm:text-5xl lg:text-[3.1rem] leading-[1.22]'
                : 'text-4xl sm:text-5xl lg:text-[3.65rem] leading-[1.06]'
            }`}
          >
            {t.hero.heading}
          </h1>

          <p className="text-lg sm:text-xl font-bold bg-gradient-to-r from-amber-300 via-orange-400 to-[#ff4da6] bg-clip-text text-transparent">
            {t.hero.subheading}
          </p>

          <p className="max-w-xl text-sm sm:text-base text-zinc-300 leading-relaxed">
            {t.hero.description}
          </p>

          {/* Prominent CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#works"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 px-6 py-3.5 text-sm sm:text-base font-extrabold text-black shadow-[0_0_28px_rgba(249,115,22,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_38px_rgba(251,191,36,0.65)]"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#e6007a]/60 bg-[#e6007a]/15 px-6 py-3.5 text-sm sm:text-base font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-[#e6007a] hover:shadow-[0_0_28px_rgba(230,0,122,0.5)]"
            >
              <span>{t.hero.ctaSecondary}</span>
            </a>

            <a
              href={BUSINESS_INFO.primaryPhoneTel}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-300"
            >
              <PhoneCall className="h-4 w-4 text-amber-400" />
              <span>{BUSINESS_INFO.primaryPhoneDisplay}</span>
            </a>
          </div>

          {/* Highlights Strip */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 max-w-xl">
            {t.hero.highlights.map((item, idx) => (
              <div key={idx} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="font-display text-base sm:text-xl font-extrabold text-amber-300">
                  {item.value}
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 mt-0.5 leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Brand Reference Visual Column */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            {/* Animated LED Glow Frame */}
            <div className="relative overflow-hidden rounded-3xl border border-amber-400/40 bg-[#0d0d13] p-2.5 animate-led-pulse">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black">
                <img
                  src={current.src}
                  alt={current.alt}
                  className="h-full w-full object-cover transition-all duration-500"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                />

                {/* Top Overlay Tag */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 border border-white/15 px-3 py-1 text-xs font-bold text-amber-300 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e6007a] animate-ping" />
                  <span>{current.badge}</span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
                      <MapPin className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                      <span>Railway Station Road, Dharmapuri</span>
                    </div>
                    <p className="text-xs text-zinc-300 mt-0.5 line-clamp-2">
                      {t.hero.referenceCaption}
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Thumbnails Switcher */}
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {Object.entries(visuals).map(([key, item]) => {
                  const isActive = activeVisual === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveVisual(key)}
                      className={`group relative overflow-hidden rounded-xl border p-1 transition-all ${
                        isActive
                          ? 'border-amber-400 bg-amber-400/15 shadow-[0_0_12px_rgba(251,191,36,0.35)]'
                          : 'border-white/10 bg-white/5 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-lg">
                        <img
                          src={item.src}
                          alt={item.badge}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <span className="mt-1 block truncate text-[11px] font-semibold text-zinc-200">
                        {item.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
