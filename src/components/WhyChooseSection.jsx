import React from 'react';
import { Palette, Sliders, Sparkles, Layers3, MapPinned } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const REASON_ICONS = [Palette, Sliders, Sparkles, Layers3, MapPinned];

export default function WhyChooseSection() {
  const { t } = useLanguage();

  return (
    <section
      id="why-choose-us"
      className="relative border-t border-white/10 bg-[#0b0b10] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <span className="inline-block rounded-full border border-[#e6007a]/40 bg-[#e6007a]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#ff66b2]">
            {t.whyChoose.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            {t.whyChoose.heading}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {t.whyChoose.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {t.whyChoose.reasons.map((reason, idx) => {
            const Icon = REASON_ICONS[idx % REASON_ICONS.length];
            return (
              <div
                key={idx}
                className="group rounded-2xl border border-white/10 bg-[#13131b] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-[0_12px_30px_-10px_rgba(251,191,36,0.28)]"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/30 bg-gradient-to-br from-orange-500/20 to-[#e6007a]/20 text-amber-300 transition-colors group-hover:from-orange-500 group-hover:to-amber-400 group-hover:text-black">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {reason.title}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
