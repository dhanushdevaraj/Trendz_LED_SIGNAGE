import React from 'react';
import { PhoneCall, MapPin, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/siteConfig';
import BrandLogo from './BrandLogo';

export default function Footer({ onSelectService }) {
  const { t } = useLanguage();

  const quickLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#works', label: t.nav.works },
    { href: '#customers', label: t.nav.customers },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-amber-500/20 bg-[#050507] text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo tagline={t.footer.tagline} />
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-zinc-400 transition-colors hover:text-amber-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              {t.services.items.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="text-left text-zinc-400 transition-colors hover:text-amber-300"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contactTitle}
            </h3>

            <div className="space-y-3 text-sm">
              <a
                href={BUSINESS_INFO.primaryPhoneTel}
                className="flex items-center gap-2.5 font-semibold text-white hover:text-amber-300"
              >
                <PhoneCall className="h-4 w-4 text-orange-400 shrink-0" />
                <span>{BUSINESS_INFO.primaryPhoneDisplay}</span>
              </a>

              <div className="flex items-start gap-2.5 text-zinc-400">
                <MapPin className="mt-1 h-4 w-4 text-[#e6007a] shrink-0" />
                <address className="not-italic leading-relaxed">
                  {t.contact.addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:underline"
              >
                <span>{t.footer.mapsLink}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500">
          <p>{t.footer.copyright}</p>
          <p className="text-zinc-400">tReNdZ – {t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
