import React from 'react';
import { PhoneCall, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteConfig';

export default function FloatingQuickActions() {
  const { language } = useLanguage();

  const quickMsg =
    language === 'ta'
      ? 'வணக்கம் tReNdZ! விளம்பரப் பலகை / ஃப்ளெக்ஸ் பிரிண்டிங் குறித்து விபரம் கேட்க விரும்புகிறேன்.'
      : 'Hello tReNdZ! I would like to enquire about a signboard or flex printing.';

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5">
      <a
        href={buildWhatsAppUrl(quickMsg)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-black shadow-[0_8px_24px_rgba(16,185,129,0.45)] transition-transform hover:scale-110"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
      <a
        href={BUSINESS_INFO.primaryPhoneTel}
        aria-label="Call tReNdZ"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-400 text-black shadow-[0_8px_24px_rgba(249,115,22,0.45)] transition-transform hover:scale-110"
      >
        <PhoneCall className="h-5 w-5" />
      </a>
    </div>
  );
}
