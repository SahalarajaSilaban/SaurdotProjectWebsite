import React, { useState } from 'react';
import { CheckCircle2, Instagram, Mail, MapPin, Phone, Send, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO, UI_LABELS } from '../data/siteContent';
import { UlosDivider } from '../components/cultural/BatakMotifs';

function encodeFormData(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    'bot-field': '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'contact',
          ...formState,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '', 'bot-field': '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#f6efe4] pt-16 text-[#1b1314]">
      {/* Top Section: Bright Parchment Direct Message Form Framed by Dual Stacked Gorga Columns */}
      <section className="relative overflow-hidden bg-[#f6efe4] pb-16 pt-14">
        {/* Left Gorga Column (2 stacked vertically with ~1cm / 38px gap, shifted ~2cm outward) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-[68px] hidden flex-col items-center justify-center gap-[38px] md:flex lg:-left-[52px] xl:-left-[36px]"
        >
          <img
            src="/media/Gorga/processed/gorga-01-lineart-crimson.svg"
            alt=""
            width={736}
            height={1042}
            decoding="async"
            className="h-[360px] w-auto select-none object-contain opacity-[0.26]"
          />
          <img
            src="/media/Gorga/processed/gorga-01-lineart-crimson.svg"
            alt=""
            width={736}
            height={1042}
            loading="lazy"
            decoding="async"
            className="h-[360px] w-auto select-none object-contain opacity-[0.26]"
          />
        </div>

        {/* Right Gorga Column (2 mirrored & stacked vertically with ~1cm / 38px gap, shifted ~2cm outward) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -right-[68px] hidden flex-col items-center justify-center gap-[38px] md:flex lg:-right-[52px] xl:-right-[36px]"
        >
          <img
            src="/media/Gorga/processed/gorga-01-lineart-crimson.svg"
            alt=""
            width={736}
            height={1042}
            decoding="async"
            className="h-[360px] w-auto -scale-x-100 select-none object-contain opacity-[0.26]"
          />
          <img
            src="/media/Gorga/processed/gorga-01-lineart-crimson.svg"
            alt=""
            width={736}
            height={1042}
            loading="lazy"
            decoding="async"
            className="h-[360px] w-auto -scale-x-100 select-none object-contain opacity-[0.26]"
          />
        </div>

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <span className="font-mono-editorial text-xs font-bold uppercase tracking-[0.24em] text-[#9e2a2b]">
              {t(UI_LABELS.contact.pageTag)}
            </span>
            <h1 className="font-display mt-2 text-4xl font-black text-[#1b1314] sm:text-5xl">
              {t(UI_LABELS.contact.pageTitle)}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#3a2a2c]">
              {t(UI_LABELS.contact.pageDesc)}
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-[#9e2a2b]/25 bg-[#fffaf2] p-6 shadow-xl sm:p-8">
            {status === 'success' ? (
              <div className="flex flex-col items-center py-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-600" />
                <h2 className="font-display mt-4 text-2xl font-bold text-[#1b1314]">
                  {t(UI_LABELS.contact.form.successTitle)}
                </h2>
                <p className="mt-2 max-w-md text-sm text-[#3a2a2c]">
                  {t(UI_LABELS.contact.form.successDesc)}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 rounded-full border border-[#9e2a2b]/40 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#9e2a2b] hover:bg-[#9e2a2b]/10"
                >
                  Kirim Pesan Lain / Send Another
                </button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don’t fill this out:
                    <input
                      name="bot-field"
                      value={formState['bot-field']}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, 'bot-field': e.target.value }))
                      }
                    />
                  </label>
                </p>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9e2a2b]"
                    >
                      {t(UI_LABELS.contact.form.name)}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder={t(UI_LABELS.contact.form.namePlaceholder)}
                      className="w-full rounded-xl border border-[#9e2a2b]/25 bg-[#f9f4eb] px-4 py-3 text-sm text-[#1b1314] placeholder-[#1b1314]/40 outline-none transition focus:border-[#9e2a2b]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9e2a2b]"
                    >
                      {t(UI_LABELS.contact.form.email)}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder={t(UI_LABELS.contact.form.emailPlaceholder)}
                      className="w-full rounded-xl border border-[#9e2a2b]/25 bg-[#f9f4eb] px-4 py-3 text-sm text-[#1b1314] placeholder-[#1b1314]/40 outline-none transition focus:border-[#9e2a2b]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9e2a2b]"
                  >
                    {t(UI_LABELS.contact.form.subject)}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    required
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder={t(UI_LABELS.contact.form.subjectPlaceholder)}
                    className="w-full rounded-xl border border-[#9e2a2b]/25 bg-[#f9f4eb] px-4 py-3 text-sm text-[#1b1314] placeholder-[#1b1314]/40 outline-none transition focus:border-[#9e2a2b]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9e2a2b]"
                  >
                    {t(UI_LABELS.contact.form.message)}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder={t(UI_LABELS.contact.form.messagePlaceholder)}
                    className="w-full rounded-xl border border-[#9e2a2b]/25 bg-[#f9f4eb] px-4 py-3 text-sm text-[#1b1314] placeholder-[#1b1314]/40 outline-none transition focus:border-[#9e2a2b]"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-red-400 bg-red-50 p-3.5 text-xs text-red-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>{t(UI_LABELS.contact.form.errorDesc)}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#9e2a2b] px-6 py-3.5 text-sm font-bold text-[#f5efe6] shadow-lg shadow-[#9e2a2b]/25 transition hover:bg-[#822021] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status === 'submitting'
                      ? t(UI_LABELS.contact.form.sending)
                      : t(UI_LABELS.contact.form.submit)}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <UlosDivider variant="double" />

      {/* Lower Section: Standard Contact Details on Rich Charcoal-Crimson Band */}
      <section className="bg-[#1e0f12] py-16 text-[#f5efe6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="font-display mb-8 text-center text-2xl font-bold text-[#f5efe6] sm:text-3xl">
            {t(UI_LABELS.contact.detailsTitle)}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`tel:${CONTACT_INFO.contactPerson}`}
              className="rounded-2xl border border-[#d4a359]/25 bg-[#2a1519] p-5 transition hover:border-[#d4a359]"
            >
              <Phone className="h-5 w-5 text-[#d4a359]" />
              <p className="font-mono-editorial mt-3 text-xs uppercase tracking-wider text-[#f5efe6]/60">
                {t(UI_LABELS.contact.cpLabel)}
              </p>
              <p className="mt-1 text-base font-bold text-[#f5efe6]">
                {CONTACT_INFO.contactPerson}
              </p>
            </a>

            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="rounded-2xl border border-[#d4a359]/25 bg-[#2a1519] p-5 transition hover:border-[#d4a359]"
            >
              <Mail className="h-5 w-5 text-[#f06b6b]" />
              <p className="font-mono-editorial mt-3 text-xs uppercase tracking-wider text-[#f5efe6]/60">
                {t(UI_LABELS.contact.emailLabel)}
              </p>
              <p className="mt-1 break-all text-sm font-bold text-[#f5efe6]">
                {CONTACT_INFO.email}
              </p>
            </a>

            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-[#d4a359]/25 bg-[#2a1519] p-5 transition hover:border-[#d4a359]"
            >
              <Instagram className="h-5 w-5 text-[#d4a359]" />
              <p className="font-mono-editorial mt-3 text-xs uppercase tracking-wider text-[#f5efe6]/60">
                {t(UI_LABELS.contact.instagramLabel)}
              </p>
              <p className="mt-1 text-base font-bold text-[#f5efe6]">
                {CONTACT_INFO.instagramHandle}
              </p>
            </a>

            <div className="rounded-2xl border border-[#d4a359]/25 bg-[#2a1519] p-5">
              <MapPin className="h-5 w-5 text-[#f06b6b]" />
              <p className="font-mono-editorial mt-3 text-xs uppercase tracking-wider text-[#f5efe6]/60">
                {t(UI_LABELS.contact.baseLabel)}
              </p>
              <p className="mt-1 text-sm font-semibold leading-snug text-[#f5efe6]">
                {CONTACT_INFO.base}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
