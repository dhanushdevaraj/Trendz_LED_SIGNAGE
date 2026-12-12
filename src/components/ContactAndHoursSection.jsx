import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  PhoneCall,
  MapPin,
  MessageCircle,
  ExternalLink,
  Send,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteConfig';

function getDharmapuriStatus() {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value?.toLowerCase() || 'monday';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value || 0);
    const minute = Number(parts.find((p) => p.type === 'minute')?.value || 0);
    const totalMinutes = hour * 60 + minute;

    const openMinutes = weekday === 'sunday' ? 9 * 60 : 9 * 60 + 30;
    const closeMinutes = 21 * 60 + 30;

    return {
      todayKey: weekday,
      isOpen: totalMinutes >= openMinutes && totalMinutes <= closeMinutes,
    };
  } catch {
    return { todayKey: 'monday', isOpen: true };
  }
}

export default function ContactAndHoursSection({ preselectedService, prefilledNote }) {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const shopStatus = useMemo(() => getDharmapuriStatus(), []);

  useEffect(() => {
    if (preselectedService || prefilledNote) {
      setFormData((prev) => ({
        ...prev,
        service: preselectedService || prev.service,
        message: prefilledNote ? prefilledNote : prev.message,
      }));
      setSubmittedData(null);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService, prefilledNote]);

  const validate = () => {
    const nextErrors = {};
    const errText = t.contact.form.errors;
    const trimmedName = formData.name.trim();
    const digitsOnly = formData.phone.replace(/\D/g, '');
    const normalizedDigits =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly.length === 11 && digitsOnly.startsWith('0')
        ? digitsOnly.slice(1)
        : digitsOnly;

    if (trimmedName.length < 2) {
      nextErrors.name = errText.nameRequired;
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = errText.phoneRequired;
    } else if (normalizedDigits.length !== 10) {
      nextErrors.phone = errText.phoneInvalid;
    }
    if (!formData.service) {
      nextErrors.service = errText.serviceRequired;
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = errText.messageRequired;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData({ ...formData });
  };

  const handleReset = () => {
    setFormData({ name: '', phone: '', service: '', message: '' });
    setErrors({});
    setSubmittedData(null);
  };

  const resolveServiceTitle = (serviceId) =>
    t.services.items.find((item) => item.id === serviceId)?.title || serviceId;

  const submittedServiceTitle = submittedData ? resolveServiceTitle(submittedData.service) : '';

  const whatsappText = submittedData
    ? language === 'ta'
      ? `வணக்கம் tReNdZ! என் பெயர் ${submittedData.name} (${submittedData.phone}). தேவை: ${submittedServiceTitle}. விபரம்: ${submittedData.message}`
      : `Hello tReNdZ! My name is ${submittedData.name} (${submittedData.phone}). Service needed: ${submittedServiceTitle}. Details: ${submittedData.message}`
    : language === 'ta'
    ? 'வணக்கம் tReNdZ! LED பலகை / ஃப்ளெக்ஸ் பிரிண்டிங் விலை விவரம் தெரிந்து கொள்ள விரும்புகிறேன்.'
    : 'Hello tReNdZ! I would like to enquire about LED signage / flex printing for my business.';

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#070709] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 trendz-geo-pattern opacity-35"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Working Hours Band */}
        <div
          id="hours"
          className="overflow-hidden rounded-3xl border border-white/10 bg-[#12121a] p-6 sm:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Clock className="h-3.5 w-3.5" />
                <span>{t.hours.eyebrow}</span>
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
                {t.hours.heading}
              </h2>
              <p className="text-sm text-zinc-400">{t.hours.subheading}</p>
            </div>

            <div
              className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-xs sm:text-sm font-bold ${
                shopStatus.isOpen
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-rose-500/40 bg-rose-500/15 text-rose-300'
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  shopStatus.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'
                }`}
              />
              <span>{shopStatus.isOpen ? t.hours.statusOpen : t.hours.statusClosed}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {t.hours.days.map((day) => {
              const isToday = day.key === shopStatus.todayKey;
              return (
                <div
                  key={day.key}
                  className={`rounded-2xl border p-4 transition-colors ${
                    isToday
                      ? 'border-amber-400/60 bg-gradient-to-b from-amber-500/15 to-orange-500/5 shadow-[0_0_20px_rgba(251,191,36,0.18)]'
                      : 'border-white/10 bg-black/35'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-white">
                      {day.name}
                    </span>
                    {isToday && (
                      <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-black">
                        {t.hours.todayLabel}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 text-xs font-medium text-amber-300/95">
                    {day.time}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Grid: Info + Form + Map */}
        <div className="space-y-8">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <span className="inline-block rounded-full border border-[#e6007a]/40 bg-[#e6007a]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#ff66b2]">
              {t.contact.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              {t.contact.heading}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {t.contact.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Details & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-amber-400/30 bg-[#12121a] p-6 sm:p-8 space-y-6 led-border-glow">
                <div>
                  <h3 className="font-display text-xl font-black text-white">
                    {t.contact.businessName}
                  </h3>
                </div>

                {/* Phones */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400 border border-orange-500/30">
                      <PhoneCall className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        {t.contact.phoneLabel}
                      </div>
                      <a
                        href={BUSINESS_INFO.primaryPhoneTel}
                        className="mt-0.5 block font-display text-lg font-bold text-white hover:text-amber-300"
                      >
                        {BUSINESS_INFO.primaryPhoneDisplay}
                      </a>
                      <div className="mt-1 text-xs text-zinc-400">
                        {t.contact.altPhoneLabel}:{' '}
                        <a
                          href={BUSINESS_INFO.secondaryPhoneTel}
                          className="text-zinc-200 hover:text-amber-300"
                        >
                          {BUSINESS_INFO.secondaryPhoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6007a]/15 text-[#ff66b2] border border-[#e6007a]/30">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        {t.contact.addressLabel}
                      </div>
                      <address className="mt-1 not-italic text-sm text-zinc-200 leading-relaxed">
                        {t.contact.addressLines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a
                    href={BUSINESS_INFO.primaryPhoneTel}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-3 text-sm font-extrabold text-black shadow-lg transition-transform hover:scale-[1.02]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>{t.contact.callNow}</span>
                  </a>

                  <a
                    href={buildWhatsAppUrl(whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-4 py-3 text-sm font-bold text-emerald-300 transition-colors hover:bg-emerald-500 hover:text-black"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.contact.whatsappBtn}</span>
                  </a>
                </div>

                <p className="text-[11px] text-zinc-400">{t.contact.whatsappNote}</p>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-300"
                >
                  <span>{t.contact.mapsBtn}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Embedded Google Map */}
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#12121a] p-2">
                <iframe
                  title={t.contact.mapTitle}
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full rounded-2xl border-0 grayscale-[20%] contrast-[1.05]"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-3xl border border-white/10 bg-[#12121a] p-6 sm:p-10">
                <div className="space-y-2 pb-6 border-b border-white/10">
                  <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
                    {t.contact.form.title}
                  </h3>
                  <p className="text-sm text-zinc-400">{t.contact.form.subtitle}</p>
                </div>

                {submittedData ? (
                  <div className="mt-8 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 sm:p-8 space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-400" />
                      <div>
                        <h4 className="font-display text-xl font-bold text-white">
                          {t.contact.form.successTitle}
                        </h4>
                        <p className="mt-1.5 text-sm text-zinc-300 leading-relaxed">
                          {t.contact.form.successDesc}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-zinc-200 space-y-1.5">
                      <div>
                        <span className="text-zinc-400">{t.contact.form.nameLabel}: </span>
                        <strong>{submittedData.name}</strong>
                      </div>
                      <div>
                        <span className="text-zinc-400">{t.contact.form.phoneLabel}: </span>
                        <strong>{submittedData.phone}</strong>
                      </div>
                      <div>
                        <span className="text-zinc-400">{t.contact.form.serviceLabel}: </span>
                        <strong>{submittedServiceTitle}</strong>
                      </div>
                      <div>
                        <span className="text-zinc-400">{t.contact.form.messageLabel}: </span>
                        <span>{submittedData.message}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-extrabold text-black shadow-lg hover:bg-emerald-400"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>{t.contact.form.sendViaWhatsapp}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>{t.contact.form.resetBtn}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-zinc-200 mb-2"
                        >
                          {t.contact.form.nameLabel} <span className="text-[#e6007a]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => {
                            setFormData({ ...formData, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder={t.contact.form.namePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full rounded-xl border bg-[#09090d] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 ${
                            errors.name
                              ? 'border-rose-500 focus:ring-rose-500/40'
                              : 'border-white/15 focus:border-amber-400 focus:ring-amber-400/30'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-zinc-200 mb-2"
                        >
                          {t.contact.form.phoneLabel} <span className="text-[#e6007a]">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          inputMode="tel"
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData({ ...formData, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder={t.contact.form.phonePlaceholder}
                          aria-invalid={Boolean(errors.phone)}
                          className={`w-full rounded-xl border bg-[#09090d] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? 'border-rose-500 focus:ring-rose-500/40'
                              : 'border-white/15 focus:border-amber-400 focus:ring-amber-400/30'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Service Required */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-semibold text-zinc-200 mb-2"
                      >
                        {t.contact.form.serviceLabel} <span className="text-[#e6007a]">*</span>
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => {
                          setFormData({ ...formData, service: e.target.value });
                          if (errors.service) setErrors({ ...errors, service: undefined });
                        }}
                        aria-invalid={Boolean(errors.service)}
                        className={`w-full rounded-xl border bg-[#09090d] px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 ${
                          errors.service
                            ? 'border-rose-500 focus:ring-rose-500/40'
                            : 'border-white/15 focus:border-amber-400 focus:ring-amber-400/30'
                        }`}
                      >
                        <option value="">{t.contact.form.servicePlaceholder}</option>
                        {t.services.items.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-zinc-200 mb-2"
                      >
                        {t.contact.form.messageLabel} <span className="text-[#e6007a]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder={t.contact.form.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        className={`w-full rounded-xl border bg-[#09090d] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 ${
                          errors.message
                            ? 'border-rose-500 focus:ring-rose-500/40'
                            : 'border-white/15 focus:border-amber-400 focus:ring-amber-400/30'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e6007a] via-orange-500 to-amber-400 px-8 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-[0_0_24px_rgba(249,115,22,0.4)] transition-transform hover:scale-[1.02]"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t.contact.form.submitBtn}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
