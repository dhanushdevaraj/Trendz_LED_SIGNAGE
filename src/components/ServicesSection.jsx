import React from 'react';
import {
  Zap,
  Box,
  Layers,
  Printer,
  Store,
  Megaphone,
  Palette,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_IMAGES } from '../data/portfolioData';

const SERVICE_ICONS = {
  'led-sign-boards': Zap,
  '3d-letter-sign-boards': Box,
  'acrylic-sign-boards': Layers,
  'flex-printing': Printer,
  'shop-name-boards': Store,
  'business-advertising-boards': Megaphone,
  'custom-signage-designs': Palette,
};

export default function ServicesSection({ onSelectService }) {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      className="relative border-t border-white/10 bg-[#070709] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 trendz-geo-pattern opacity-35"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <span className="inline-block rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            {t.services.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            {t.services.heading}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {t.services.subheading}
          </p>
        </div>

        {/* 7 Service Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] || Zap;
            const imageSrc = SERVICE_IMAGES[service.id];
            const isLastCentered = index === t.services.items.length - 1;

            return (
              <article
                key={service.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121219] transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/50 hover:shadow-[0_16px_42px_-12px_rgba(249,115,22,0.35)] ${
                  isLastCentered ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <img
                    src={imageSrc}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#121219] via-black/25 to-transparent"
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 border border-white/15 px-3 py-1 text-[11px] font-bold text-amber-300 backdrop-blur-md">
                    <span>{service.tag}</span>
                  </div>
                  <div className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/35 bg-[#0d0d13]/90 text-orange-400 shadow-lg transition-colors group-hover:bg-orange-500 group-hover:text-black">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-500/40 bg-orange-500/10 px-4 py-2.5 text-sm font-bold text-orange-300 transition-all hover:bg-gradient-to-r hover:from-orange-500 hover:to-amber-400 hover:text-black hover:border-transparent"
                    >
                      <span>{t.services.enquireBtn}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
