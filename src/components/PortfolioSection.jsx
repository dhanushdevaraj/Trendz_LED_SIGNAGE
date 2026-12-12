import React, { useMemo, useState } from 'react';
import { Eye, Sparkles, X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';

export default function PortfolioSection({ onEnquireProject }) {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const categoryEntries = Object.entries(t.works.categories);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="works"
      className="relative border-t border-white/10 bg-[#0b0b10] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6007a]/40 bg-[#e6007a]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#ff66b2]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.works.eyebrow}</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              {t.works.heading}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {t.works.subheading}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-300">
            <span>{t.works.teamBadge}</span>
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {categoryEntries.map(([key, label]) => {
            const isActive = activeCategory === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(key)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#e6007a] via-orange-500 to-amber-400 text-white shadow-[0_0_18px_rgba(249,115,22,0.4)]'
                    : 'border border-white/15 bg-[#14141c] text-zinc-300 hover:border-amber-400/40 hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Masonry / Responsive Multi-Column Gallery */}
        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 space-y-5">
          {filteredItems.map((item) => {
            const copy = item[language] || item.en;
            const categoryLabel = t.works.categories[item.category];

            return (
              <article
                key={item.id}
                className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-[#14141d] transition-all duration-300 hover:border-amber-400/50 hover:shadow-[0_14px_38px_-10px_rgba(249,115,22,0.35)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <div className="relative overflow-hidden bg-black">
                    <img
                      src={item.image}
                      alt={copy.title}
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                    />
                    <div className="absolute top-3 left-3 rounded-full bg-black/75 border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                      {categoryLabel}
                    </div>
                    <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Eye className="h-4 w-4 text-amber-300" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                        {copy.title}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-300 line-clamp-2">
                        {copy.caption}
                      </p>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem[language]?.title || selectedItem.en.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-amber-400/35 bg-[#12121a] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label={t.works.closeModal}
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-white border border-white/20 hover:bg-[#e6007a]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[62vh] w-full overflow-hidden bg-black flex items-center justify-center">
              <img
                src={selectedItem.image}
                alt={(selectedItem[language] || selectedItem.en).title}
                className="max-h-[62vh] w-full object-contain"
              />
            </div>

            <div className="p-6 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-400/15 border border-amber-400/35 px-3 py-1 text-xs font-bold text-amber-300">
                  {t.works.categories[selectedItem.category]}
                </span>
                <span className="text-xs font-medium text-zinc-400">
                  {(selectedItem[language] || selectedItem.en).client}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                {(selectedItem[language] || selectedItem.en).title}
              </h3>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {(selectedItem[language] || selectedItem.en).caption}
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const projectTitle = (selectedItem[language] || selectedItem.en).title;
                    setSelectedItem(null);
                    onEnquireProject(projectTitle);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e6007a] via-orange-500 to-amber-400 px-5 py-2.5 text-sm font-bold text-white shadow-lg"
                >
                  <span>{t.works.enquireSimilar}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
