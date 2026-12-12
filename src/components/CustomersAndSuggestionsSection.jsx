import React from 'react';
import { HeartHandshake, Lightbulb, Quote, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CustomersAndSuggestionsSection({ onAdviceClick }) {
  const { t } = useLanguage();

  return (
    <section
      id="customers"
      className="relative border-t border-white/10 bg-[#070709] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-10 top-16 h-72 w-72 rounded-full bg-[#e6007a]/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            <HeartHandshake className="h-3.5 w-3.5 text-[#e6007a]" />
            <span>{t.customers.eyebrow}</span>
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            {t.customers.heading}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {t.customers.subheading}
          </p>
        </div>

        {/* Happy Customer Stories */}
        <div className="space-y-6">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e6007a]" />
            <span>{t.customers.highlightsTitle}</span>
          </h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.customers.testimonials.map((item, idx) => (
              <article
                key={idx}
                className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121219] p-6 transition-all hover:border-amber-400/40"
              >
                <div>
                  <Quote className="h-8 w-8 text-amber-400/60" />
                  <p className="mt-4 text-sm sm:text-base text-zinc-200 leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="font-display text-base font-bold text-white">
                    {item.client}
                  </div>
                  <div className="text-xs font-semibold text-amber-300 mt-0.5">
                    {item.work}
                  </div>
                  <div className="text-xs text-zinc-400 mt-0.5">{item.location}</div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Studio Suggestions for Shop Owners */}
        <div className="overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-[#14141e] via-[#101016] to-[#1a1017] p-6 sm:p-10 led-border-glow">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Lightbulb className="h-4 w-4 text-orange-400" />
                <span>tReNdZ Expert Tips</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
                {t.customers.suggestionsTitle}
              </h3>
              <p className="text-sm text-zinc-300">{t.customers.suggestionsSubtitle}</p>
            </div>

            <button
              type="button"
              onClick={onAdviceClick}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-3 text-sm font-extrabold text-black shadow-lg transition-transform hover:scale-[1.03]"
            >
              <span>{t.customers.suggestionCta}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {t.customers.suggestions.map((tip, idx) => (
              <div
                key={idx}
                className="flex gap-4 rounded-2xl border border-white/10 bg-black/35 p-5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e6007a] to-orange-500 font-display text-sm font-black text-white">
                  0{idx + 1}
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white">
                    {tip.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                    {tip.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
