import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Coins,
  Copy,
  Globe,
  Landmark,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PAGE_HERO_IMAGES } from '../config/assets';
import {
  CONTACT_PLACEHOLDERS,
  GIVING_ACCOUNTS,
  GLOBAL_LOCATIONS,
} from '../data/ministryData';
import { ministryApi } from '../services/api';
import { PageHero, Reveal, SectionHeading } from '../components/ui/MotionPrimitives';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [activeAccountTab, setActiveAccountTab] = useState<string>('all');
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const handleCopy = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedValue(val);
      window.setTimeout(() => setCopiedValue(null), 2200);
    } catch {
      setCopiedValue(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      setFeedback({
        ok: false,
        text: 'Please complete your name, a valid email address, and your message.',
      });
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    const res = await ministryApi.submitContact(form);
    setSubmitting(false);
    setFeedback({ ok: res.success, text: res.message });
    if (res.success) {
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    }
  };

  const visibleAccounts =
    activeAccountTab === 'all'
      ? GIVING_ACCOUNTS
      : GIVING_ACCOUNTS.filter((a) => a.id === activeAccountTab);

  return (
    <div className="bg-white">
      <PageHero
        kicker="Get In Touch"
        title="Contact & Kingdom Partnership"
        subtitle="Connect with Breach Repairers Christ Kingdom Network Inc. or give through our official local, international (USD, EUR, GBP), and cryptocurrency (USDT BEP20) accounts."
        imageUrl={PAGE_HERO_IMAGES.contact}
        imageAlt="Contact BRCKN"
      />

      {/* GIVE / PARTNER: Local, International & Crypto Accounts */}
      <section
        id="give-partner"
        className="py-16 md:py-26 royal-double-bg text-white border-y border-[#F5C518]/35 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Give / Partner"
              title="Official Local, International & Crypto Accounts"
              subtitle="Select a currency below or view all accounts together. Tap any copy button to copy exact account numbers, routing codes, SWIFT, IBAN, sort code, or wallet address."
              theme="dark"
              align="center"
            />
          </Reveal>

          {/* Interactive Filter Tabs */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All Accounts' },
              { id: 'local', label: 'Local (NGN)' },
              { id: 'usd', label: 'USD (USA)' },
              { id: 'eur', label: 'EUR (Euro)' },
              { id: 'gbp', label: 'GBP (UK)' },
              { id: 'crypto', label: 'USDT (BEP20)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveAccountTab(tab.id)}
                className={`px-3.5 sm:px-4 py-2.5 rounded-full text-xs font-semibold transition-all min-h-[42px] whitespace-nowrap ${
                  activeAccountTab === tab.id
                    ? 'bg-[#F5C518] text-[#0C2E73] shadow-lg'
                    : 'glass-btn text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visibleAccounts.map((acc) => {
              const Icon =
                acc.id === 'crypto' ? Coins : acc.id === 'local' ? Landmark : Globe;
              return (
                <article
                  key={acc.id}
                  className={`glass-card-dark rounded-3xl p-6 sm:p-8 flex flex-col gap-5 ${
                    acc.id === 'crypto' && activeAccountTab === 'all' ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white">
                        {acc.currency}
                      </p>
                      <h3 className="mt-1 text-xl sm:text-2xl font-bold text-white">
                        {acc.title}
                      </h3>
                      <p className="mt-1 text-xs text-white/85">{acc.subtitle}</p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0C2E73] to-[#092256] border border-white/75 flex items-center justify-center shrink-0 shadow-md">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  <div className="gold-hairline-left max-w-[160px]" />

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {acc.fields.map((field) => {
                      const isCopied = copiedValue === field.value;
                      const fullSpan =
                        field.label.includes('Address') || field.label.includes('Account Name');
                      return (
                        <div
                          key={field.label}
                          className={`rounded-xl p-3.5 bg-white/8 border border-white/15 ${
                            fullSpan ? 'sm:col-span-2' : ''
                          }`}
                        >
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                            {field.label}
                          </dt>
                          <dd className="mt-1 flex items-center justify-between gap-2.5 flex-wrap">
                            <span className="text-sm font-semibold text-white break-all tabular-nums">
                              {field.value}
                            </span>
                            {field.copyable && (
                              <button
                                type="button"
                                onClick={() => handleCopy(field.value)}
                                className="glass-btn rounded-lg px-2.5 py-1 text-[11px] font-medium shrink-0"
                                aria-label={`Copy ${field.label}`}
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-white" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            )}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Placeholders */}
      <section className="py-16 md:py-26 ash-surface-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                kicker="Send a Message"
                title="Contact Form"
                subtitle="Validated and prepared for direct integration with the future PHP/MySQL backend API."
              />
            </Reveal>

            <form
              onSubmit={handleSubmit}
              className="mt-8 glass-panel-light rounded-3xl p-6 sm:p-10 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="ct-name" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                    Name *
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#0C2E73]/20 text-[#0C2E73] focus:border-[#0C2E73] focus:outline-none min-h-[46px]"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="ct-email" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                    Email *
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#0C2E73]/20 text-[#0C2E73] focus:border-[#0C2E73] focus:outline-none min-h-[46px]"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="ct-phone" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                    Phone
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#0C2E73]/20 text-[#0C2E73] focus:border-[#0C2E73] focus:outline-none min-h-[46px]"
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <label htmlFor="ct-subject" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                    Subject
                  </label>
                  <input
                    id="ct-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#0C2E73]/20 text-[#0C2E73] focus:border-[#0C2E73] focus:outline-none min-h-[46px]"
                    placeholder="Enquiry subject"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ct-message" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="ct-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#0C2E73]/20 text-[#0C2E73] focus:border-[#0C2E73] focus:outline-none"
                  placeholder="Write your message here…"
                />
              </div>

              {feedback && (
                <div className="rounded-xl px-4 py-3 text-xs sm:text-sm bg-[#EEF2F9]/50 border border-[#F5C518]/60 text-[#0C2E73] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0C2E73] shrink-0 mt-0.5" />
                  <span>{feedback.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="glass-btn-royal rounded-full px-8 py-3.5 text-xs uppercase tracking-[0.08em] w-full sm:w-auto min-h-[46px] disabled:opacity-60"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{submitting ? 'Sending…' : 'Send Message'}</span>
              </button>
            </form>
          </div>

          {/* Direct Contact Placeholders & Locations */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card-light rounded-3xl p-7 sm:p-8 space-y-5">
              <h3 className="text-xl font-bold text-[#0C2E73]">Reach Us</h3>
              <div className="gold-hairline-left max-w-[100px]" />
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#0C2E73] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0C2E73]">Email</p>
                    <a
                      href={`mailto:${CONTACT_PLACEHOLDERS.email}`}
                      className="text-[#334155] hover:text-[#0C2E73] transition-colors break-all"
                    >
                      {CONTACT_PLACEHOLDERS.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#0C2E73] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0C2E73]">Phone / Text / WhatsApp</p>
                    <a
                      href={`tel:${CONTACT_PLACEHOLDERS.phone}`}
                      className="text-[#334155] hover:text-[#0C2E73] transition-colors font-medium block"
                    >
                      {CONTACT_PLACEHOLDERS.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#0C2E73]/85 mt-0.5">
                      {CONTACT_PLACEHOLDERS.phoneNote}
                    </p>
                    <a
                      href={CONTACT_PLACEHOLDERS.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:text-[#166534] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#0C2E73] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0C2E73]">Head Office Address</p>
                    <p className="text-[#334155] leading-relaxed">
                      {CONTACT_PLACEHOLDERS.address}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        CONTACT_PLACEHOLDERS.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C2E73] hover:text-[#0C2E73] underline underline-offset-4 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#0C2E73]" />
                      View Address &amp; Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card-light rounded-3xl p-6 sm:p-8 space-y-4 border-t-4 border-t-[#1244A6]">
              <h3 className="text-xl font-bold text-[#0C2E73]">Global Satellite Centres</h3>
              <div className="royal-purple-trim max-w-[110px] rounded-full" />
              <ul className="space-y-2.5 text-sm text-[#334155]">
                {GLOBAL_LOCATIONS.map((loc) => (
                  <li key={loc} className="flex items-start gap-2.5">
                    <span className="text-[#0C2E73] font-bold">·</span>
                    <span>{loc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Interactive Google Map Embed — Verified Church Head Office Location */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mt-12">
          <Reveal>
            <div className="glass-card-light rounded-3xl p-5 sm:p-7 border-t-4 border-t-[#1244A6]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#0C2E73]">
                    Find Us On The Map
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0C2E73] mt-1">
                    BRCKN Global Head Office Location
                  </h3>
                  <p className="text-xs sm:text-sm text-[#334155] mt-1">
                    {CONTACT_PLACEHOLDERS.address}
                  </p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    CONTACT_PLACEHOLDERS.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn-royal rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.06em] self-start sm:self-center"
                >
                  <MapPin className="w-4 h-4 text-white" />
                  <span>Open Directions</span>
                </a>
              </div>

              <div className="w-full overflow-hidden rounded-2xl border border-[#0C2E73]/20 shadow-inner bg-[#EEF2F9]/50">
                <iframe
                  title="BRCKN Global Head Office Location — Nekede, Owerri, Imo State, Nigeria"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    CONTACT_PLACEHOLDERS.address
                  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-[300px] sm:h-[380px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
