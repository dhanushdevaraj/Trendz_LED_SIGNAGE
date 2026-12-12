import React from 'react';
import { CheckCircle2, Lightbulb, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/10 bg-[#0b0b10] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-amber-500/10 blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Visual Collage of Workshop + Team */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 overflow-hidden rounded-2xl border border-amber-400/25 bg-[#14141c] p-1.5 led-border-glow">
              <img
                src="/images/brand/trendz-signboard.jpg"
                alt="tReNdZ Shop Signboard with colorful face art and golden geometric background"
                className="aspect-[16/10] w-full rounded-xl object-cover"
                loading="lazy"
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#14141c] p-1.5">
              <img
                src="/images/work/tn29-team-setup.jpg"
                alt="tReNdZ team assembling I Love TN 29 signboard"
                className="aspect-square w-full rounded-xl object-cover"
                loading="lazy"
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#14141c] p-1.5">
              <img
                src="/images/work/led-demo-board.png"
                alt="tReNdZ LED lighting and acrylic samples"
                className="aspect-square w-full rounded-xl object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Content Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e6007a]/40 bg-[#e6007a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ff66b2]">
            <Lightbulb className="h-3.5 w-3.5" />
            <span>{t.about.eyebrow}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            {t.about.heading}
          </h2>

          <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">
            {t.about.description}
          </p>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {t.about.secondary}
          </p>

          <div className="rounded-2xl border border-white/10 bg-[#13131b] p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-amber-300">
              {t.about.studioTitle}
            </h3>
            <ul className="space-y-3">
              {t.about.studioPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/10 px-6 py-3 text-sm font-bold text-amber-300 transition-all hover:bg-amber-400 hover:text-black"
            >
              <span>{t.about.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
