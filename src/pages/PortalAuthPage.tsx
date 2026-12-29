import { useState, type FormEvent } from 'react';
import { CheckCircle2, Info, Loader2 } from 'lucide-react';
import { PAGE_HERO_IMAGES } from '../config/assets';
import { MEMBERSHIP_QUALIFICATIONS } from '../data/ministryData';
import { ministryApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import type { RegistrationSubmission } from '../types/ministry';
import { LogoMark } from '../components/ui/MotionPrimitives';
import { SmartImage } from '../components/ui/SmartImage';

const ROLE_OPTIONS: RegistrationSubmission['desiredRole'][] = [
  'Member',
  'Disciple',
  'Worker',
  'Missionary',
  'Intercessor',
  'Minister',
  'None of the Above',
];

/**
 * Official BRCKN Become a Member — REGISTER form.
 * Structured cleanly with crisp horizontal radio button groups and
 * Royal Blue + Bright Gold institutional styling.
 * Raw passwords are never stored in browser state or localStorage.
 */
export function BecomeMemberPage() {
  const { addMemberApplication } = useAuth();

  const [form, setForm] = useState({
    firstName: '',
    middleName: '',
    surname: '',
    placeOfNativity: '',
    permanentAddress: '',
    currentAddress: '',
    nationality: '',
    phone: '',
    email: '',
    bornAgain: '' as '' | 'Yes' | 'No',
    spiritBaptized: '' as '' | 'Yes' | 'No',
    desiredRole: 'Member' as RegistrationSubmission['desiredRole'],
    howHeard: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const inputCls =
    'w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#0C2E73]/20 text-[#0C2E73] placeholder:text-[#6B7280] focus:border-[#0C2E73] focus:ring-2 focus:ring-[#F5C518]/35 focus:outline-none min-h-[46px] transition-shadow';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (
      !form.firstName.trim() ||
      !form.surname.trim() ||
      !form.placeOfNativity.trim() ||
      !form.permanentAddress.trim() ||
      !form.currentAddress.trim() ||
      !form.nationality.trim() ||
      !form.phone.trim() ||
      !form.email.includes('@')
    ) {
      setFeedback({
        ok: false,
        text: 'Please complete all required fields and provide a valid email address.',
      });
      return;
    }

    if (!form.bornAgain || !form.spiritBaptized) {
      setFeedback({
        ok: false,
        text: 'Please answer both spiritual declaration questions (born again and Holy Spirit baptism).',
      });
      return;
    }

    if (!form.howHeard.trim()) {
      setFeedback({
        ok: false,
        text: 'Please tell us how you heard about Breach Repairers Christ Kingdom Network.',
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    const payload: RegistrationSubmission = {
      firstName: form.firstName.trim(),
      middleName: form.middleName.trim() || undefined,
      surname: form.surname.trim(),
      placeOfNativity: form.placeOfNativity.trim(),
      permanentAddress: form.permanentAddress.trim(),
      currentAddress: form.currentAddress.trim(),
      nationality: form.nationality.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      bornAgain: form.bornAgain,
      spiritBaptized: form.spiritBaptized,
      desiredRole: form.desiredRole,
      howHeard: form.howHeard.trim(),
    };

    const res = await ministryApi.submitMemberApplication(payload);
    addMemberApplication(payload);
    setSubmitting(false);

    setFeedback({
      ok: res.success,
      text:
        res.mode === 'preview'
          ? `Thank you, ${payload.firstName} ${payload.surname}! Your registration form has been validated successfully in frontend preview mode. Live account storage will be enabled once connected to the PHP/MySQL server.`
          : res.message,
    });

    if (res.success) {
      setForm({
        firstName: '',
        middleName: '',
        surname: '',
        placeOfNativity: '',
        permanentAddress: '',
        currentAddress: '',
        nationality: '',
        phone: '',
        email: '',
        bornAgain: '',
        spiritBaptized: '',
        desiredRole: 'Member',
        howHeard: '',
      });
    }
  };

  return (
    <section className="relative min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-20 flex items-center bg-[#103F9A] overflow-hidden">
      <div className="absolute inset-0">
        <SmartImage
          src={PAGE_HERO_IMAGES.member}
          alt="Become a Member of BRCKN"
          loading="eager"
          className="w-full h-full"
          imgClassName="w-full h-full object-cover brightness-[1.08] contrast-[1.04]"
        />
        <div className="absolute inset-0 bg-[#0C2E73]/48" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Panel: Welcome + Official Membership Qualifications */}
          <div className="lg:col-span-4 glass-panel-dark rounded-3xl p-6 sm:p-8 space-y-6 lg:sticky lg:top-28">
            <div className="flex items-center gap-3.5">
              <LogoMark size="md" />
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white">
                  Become a Member
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">
                  Register
                </h1>
              </div>
            </div>

            <div className="gold-hairline-left max-w-[140px]" />

            <p className="text-sm font-light leading-relaxed text-white/92">
              Complete the registration form to join Breach Repairers Christ Kingdom Network Inc. and connect with discipleship, intercession, service, and global Kingdom advancement.
            </p>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-white mb-3.5">
                Membership Qualifications
              </h2>
              <ol className="space-y-2.5 text-xs sm:text-[13px] text-white/95">
                {MEMBERSHIP_QUALIFICATIONS.map((q, idx) => (
                  <li key={q} className="flex items-start gap-2.5">
                    <span className="text-white font-bold tabular-nums shrink-0">
                      {idx + 1}.
                    </span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl p-4 bg-white/10 border border-[#F5C518]/40 flex items-start gap-3 text-xs text-white/88 leading-relaxed">
              <Info className="w-4 h-4 text-white shrink-0 mt-0.5" />
              <p>
                This form runs in frontend preview mode and is structured for secure PHP/MySQL server integration on BRCKN.ORG.
              </p>
            </div>
          </div>

          {/* Right Panel: Cleanly Organized REGISTER Form */}
          <div className="lg:col-span-8 glass-panel-light rounded-3xl p-6 sm:p-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2E73] tracking-tight">
              REGISTER
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#334155] font-medium">
              Please complete every section below. Fields marked with * are required.
            </p>
            <div className="gold-hairline-left mt-4 mb-7 max-w-[140px]" />

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Section 1: Personal Details */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#0C2E73] border-b border-[#1244A6]/14 pb-2">
                  Personal Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="reg-first" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                      First Name *
                    </label>
                    <input
                      id="reg-first"
                      type="text"
                      required
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className={inputCls}
                      placeholder="First name"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-middle" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                      Middle Name
                    </label>
                    <input
                      id="reg-middle"
                      type="text"
                      value={form.middleName}
                      onChange={(e) => setForm({ ...form, middleName: e.target.value })}
                      className={inputCls}
                      placeholder="Middle name"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-surname" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                      Surname *
                    </label>
                    <input
                      id="reg-surname"
                      type="text"
                      required
                      value={form.surname}
                      onChange={(e) => setForm({ ...form, surname: e.target.value })}
                      className={inputCls}
                      placeholder="Surname"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-nativity" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                      Place of Nativity *
                    </label>
                    <input
                      id="reg-nativity"
                      type="text"
                      required
                      value={form.placeOfNativity}
                      onChange={(e) => setForm({ ...form, placeOfNativity: e.target.value })}
                      className={inputCls}
                      placeholder="Town / City / State of origin"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-nationality" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                      Nationality *
                    </label>
                    <input
                      id="reg-nationality"
                      type="text"
                      required
                      value={form.nationality}
                      onChange={(e) => setForm({ ...form, nationality: e.target.value })}
                      className={inputCls}
                      placeholder="e.g. Nigerian"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-perm" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                      Permanent Address *
                    </label>
                    <textarea
                      id="reg-perm"
                      rows={2}
                      required
                      value={form.permanentAddress}
                      onChange={(e) => setForm({ ...form, permanentAddress: e.target.value })}
                      className={`${inputCls} min-h-[76px]`}
                      placeholder="Your permanent home address"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-curr" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                      Current Address *
                    </label>
                    <textarea
                      id="reg-curr"
                      rows={2}
                      required
                      value={form.currentAddress}
                      onChange={(e) => setForm({ ...form, currentAddress: e.target.value })}
                      className={`${inputCls} min-h-[76px]`}
                      placeholder="Your current residential address"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Contact Details */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#0C2E73] border-b border-[#1244A6]/14 pb-2">
                  Contact Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-phone" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                      Phone *
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputCls}
                      placeholder="Phone or WhatsApp number"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputCls}
                      placeholder="name@example.com"
                    />
                  </div>
                </div>

              </div>

              {/* Section 3: Spiritual Declarations — Neatly Stacked & Aligned */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#0C2E73] border-b border-[#1244A6]/14 pb-2">
                  Spiritual Declarations
                </h3>

                <div className="rounded-2xl p-5 bg-white border border-[#0C2E73]/14 space-y-5">
                  {/* Question 1 */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#1244A6]/14">
                    <p id="lbl-born-again" className="text-sm font-semibold text-[#0C2E73] leading-snug">
                      Are you born again? <span className="text-[#0C2E73]">*</span>
                    </p>
                    <div
                      role="radiogroup"
                      aria-labelledby="lbl-born-again"
                      className="flex items-center gap-3 shrink-0"
                    >
                      {(['Yes', 'No'] as const).map((opt) => {
                        const selected = form.bornAgain === opt;
                        return (
                          <label
                            key={opt}
                            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer border min-w-[88px] min-h-[42px] transition-all ${
                              selected
                                ? 'bg-[#0C2E73] text-white border-[#F5C518] shadow-md'
                                : 'bg-[#EEF2F9]/50 text-[#0C2E73] border-[#1244A6]/18 hover:bg-[#EEF2F9]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="bornAgain"
                              value={opt}
                              checked={selected}
                              onChange={() => setForm({ ...form, bornAgain: opt })}
                              className="sr-only"
                            />
                            <span
                              className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                                selected ? 'border-white' : 'border-[#0C2E73]/40'
                              }`}
                            >
                              {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#FFD84D]" />}
                            </span>
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Question 2 */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p id="lbl-spirit-baptized" className="text-sm font-semibold text-[#0C2E73] leading-snug max-w-md">
                      Are you Baptized in the Holy Spirit with evidence of Speaking in tongues?{' '}
                      <span className="text-[#0C2E73]">*</span>
                    </p>
                    <div
                      role="radiogroup"
                      aria-labelledby="lbl-spirit-baptized"
                      className="flex items-center gap-3 shrink-0"
                    >
                      {(['Yes', 'No'] as const).map((opt) => {
                        const selected = form.spiritBaptized === opt;
                        return (
                          <label
                            key={opt}
                            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer border min-w-[88px] min-h-[42px] transition-all ${
                              selected
                                ? 'bg-[#0C2E73] text-white border-[#F5C518] shadow-md'
                                : 'bg-[#EEF2F9]/50 text-[#0C2E73] border-[#1244A6]/18 hover:bg-[#EEF2F9]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="spiritBaptized"
                              value={opt}
                              checked={selected}
                              onChange={() => setForm({ ...form, spiritBaptized: opt })}
                              className="sr-only"
                            />
                            <span
                              className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                                selected ? 'border-white' : 'border-[#0C2E73]/40'
                              }`}
                            >
                              {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#FFD84D]" />}
                            </span>
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4: Calling & Referral */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#0C2E73] border-b border-[#1244A6]/14 pb-2">
                  Desired Role & Referral
                </h3>

                <div className="rounded-2xl p-5 bg-white border border-[#0C2E73]/14 space-y-3">
                  <p id="lbl-desired-role" className="text-sm font-semibold text-[#0C2E73] leading-snug">
                    Would you love to be any of the following at Breach Repairers Christ Kingdom Network?{' '}
                    <span className="text-[#0C2E73]">*</span>
                  </p>
                  <div
                    role="radiogroup"
                    aria-labelledby="lbl-desired-role"
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 pt-1"
                  >
                    {ROLE_OPTIONS.map((role) => {
                      const selected = form.desiredRole === role;
                      return (
                        <label
                          key={role}
                          className={`flex items-center justify-center text-center rounded-xl px-3 py-2.5 text-xs font-semibold cursor-pointer border transition-all min-h-[44px] ${
                            selected
                              ? 'bg-[#0C2E73] text-white border-[#F5C518] shadow-md'
                              : 'bg-[#EEF2F9]/50 text-[#0C2E73] border-[#1244A6]/18 hover:bg-[#EEF2F9]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="desiredRole"
                            value={role}
                            checked={selected}
                            onChange={() => setForm({ ...form, desiredRole: role })}
                            className="sr-only"
                          />
                          <span>{role}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-heard" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                    How did you hear about us? *
                  </label>
                  <input
                    id="reg-heard"
                    type="text"
                    required
                    value={form.howHeard}
                    onChange={(e) => setForm({ ...form, howHeard: e.target.value })}
                    className={inputCls}
                    placeholder="e.g. Invitation, Social Media, Outreach, Online Search"
                  />
                </div>
              </div>

              {feedback && (
                <div
                  className={`rounded-xl px-4 py-3.5 text-xs sm:text-sm flex items-start gap-2.5 border ${
                    feedback.ok
                      ? 'bg-[#EEF2F9]/50 border-[#F5C518]/80 text-[#0C2E73]'
                      : 'bg-[#EEF2F9]/50 border-[#0C2E73]/35 text-[#0C2E73]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0C2E73] shrink-0 mt-0.5" />
                  <p>{feedback.text}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="glass-btn-royal rounded-full px-8 py-3.5 text-xs uppercase tracking-[0.08em] w-full min-h-[48px] disabled:opacity-60"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{submitting ? 'Submitting Registration…' : 'Submit Registration'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
