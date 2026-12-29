import { useState, type FormEvent } from 'react';
import { BookOpen, CheckCircle2, GraduationCap, Loader2 } from 'lucide-react';
import { PAGE_HERO_IMAGES } from '../config/assets';
import { CKTI_SCHOOLS, EDUCATION_PROGRAMMES } from '../data/ministryData';
import { ministryApi } from '../services/api';
import { PageHero, Reveal, SectionHeading } from '../components/ui/MotionPrimitives';

export function EducationPage() {
  const spiritual = EDUCATION_PROGRAMMES.filter((p) => p.division === 'Spiritual Education');
  const secular = EDUCATION_PROGRAMMES.filter((p) => p.division === 'Secular Education');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    programme: EDUCATION_PROGRAMMES[0].name,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.includes('@')) {
      setFeedback({ ok: false, text: 'Please enter your full name and a valid email address.' });
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    const res = await ministryApi.submitProgrammeEnquiry(form);
    setSubmitting(false);
    setFeedback({ ok: res.success, text: res.message });
    if (res.success) {
      setForm({ ...form, fullName: '', email: '', phone: '', message: '' });
    }
  };

  return (
    <div className="bg-white">
      <PageHero
        kicker="Education Bloc · CkED"
        title="Spiritual & Secular Education"
        subtitle="Equipping disciples, workers, intercessory coordinators, missionaries, ministers, and future generations of pacesetters grounded in Kingdom values."
        imageUrl={PAGE_HERO_IMAGES.education}
        imageAlt="BRCKN Education Bloc CkED"
      />

      {/* Spiritual Education */}
      <section className="py-20 md:py-28 ash-surface-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Spiritual Education"
              title="Training Pathways (FS · CLT · CKTI · CKSoM)"
              subtitle="Structured spiritual formation and ministerial preparation under the BRCKN Education Bloc (CkED)."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
            {spiritual.map((prog, idx) => (
              <Reveal key={prog.id} delay={idx * 0.07}>
                <article className="glass-card-light rounded-2xl p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5B2CA0]">
                        {prog.acronym || prog.division} · {prog.audience}
                      </span>
                      <BookOpen className="w-5 h-5 text-[#0C2E73] shrink-0" />
                    </div>
                    <h3 className="mt-3 text-2xl font-bold text-[#0C2E73]">{prog.name}</h3>
                    <div className="gold-hairline-left my-4 max-w-[120px]" />
                    <p className="text-[15px] leading-relaxed text-[#334155]">{prog.summary}</p>
                    {prog.id === 'ckti' && (
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {CKTI_SCHOOLS.map((school) => (
                          <div
                            key={school}
                            className="px-4 py-2.5 rounded-xl bg-[#EEF2F9]/50 border border-[#1244A6]/14 text-xs font-semibold text-[#0C2E73]"
                          >
                            {school}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="mt-7 pt-4 border-t border-[#1244A6]/14">
                    <a
                      href="#enquiry"
                      onClick={() => setForm((f) => ({ ...f, programme: prog.name }))}
                      className="text-xs font-semibold tracking-[0.12em] uppercase text-[#0C2E73] hover:text-[#0C2E73] transition-colors"
                    >
                      Enquire / Register Interest →
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Secular Education (clearly labeled Proposed) — Bold Royal Blue */}
      <section className="py-16 md:py-26 blue-double-bg text-white border-y-2 border-[#F5C518]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Secular Education"
              title="Proposed Academic Institutions"
              subtitle="Long-term educational initiatives envisioned under CkED. Both institutions are currently proposed and are not yet operational."
              theme="dark"
            />
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {secular.map((inst) => (
              <div key={inst.id} className="glass-card-dark rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold tracking-[0.2em] uppercase text-white">
                      Status: {inst.status} · Not Yet Operational
                    </span>
                    <GraduationCap className="w-5 h-5 text-white shrink-0" />
                  </div>
                  <h3 className="mt-3 text-2xl font-bold text-white">{inst.name}</h3>
                  <div className="gold-hairline-left my-4 max-w-[120px]" />
                  <p className="text-[15px] font-light leading-relaxed text-white/90">
                    {inst.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programme Enquiry / Registration Form */}
      <section id="enquiry" className="py-20 md:py-28 bg-[#EEF2F9]/50 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              kicker="Admissions & Enquiries"
              title="Programme Enquiry & Registration Interest"
              subtitle="Submit your enquiry below. Form submissions are validated and structured for connection to the upcoming PHP/MySQL backend API."
              align="center"
            />
          </Reveal>

          <form
            onSubmit={handleSubmit}
            className="mt-10 glass-panel-light rounded-3xl p-7 sm:p-10 space-y-5"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="ed-name" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="ed-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#1244A6]/18 text-[#0C2E73] focus:border-[#0C2E73] focus:outline-none min-h-[46px]"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label htmlFor="ed-email" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="ed-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#1244A6]/18 text-[#0C2E73] focus:border-[#0C2E73] focus:outline-none min-h-[46px]"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="ed-phone" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="ed-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#1244A6]/18 text-[#0C2E73] focus:border-[#0C2E73] focus:outline-none min-h-[46px]"
                  placeholder="Optional"
                />
              </div>
              <div>
                <label htmlFor="ed-programme" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                  Programme of Interest
                </label>
                <select
                  id="ed-programme"
                  value={form.programme}
                  onChange={(e) => setForm({ ...form, programme: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#1244A6]/18 text-[#0C2E73] focus:border-[#0C2E73] focus:outline-none min-h-[46px]"
                >
                  {EDUCATION_PROGRAMMES.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} {p.status === 'Proposed' ? '(Proposed)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="ed-message" className="block text-xs font-semibold text-[#0C2E73] mb-1.5">
                Message / Questions
              </label>
              <textarea
                id="ed-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-sm bg-white border border-[#1244A6]/18 text-[#0C2E73] focus:border-[#0C2E73] focus:outline-none"
                placeholder="Share your enquiry regarding training schedules or registration requirements."
              />
            </div>

            {feedback && (
              <div
                className={`rounded-xl px-4 py-3 text-xs sm:text-sm flex items-start gap-2.5 ${
                  feedback.ok
                    ? 'bg-[#EEF2F9]/50 text-[#0C2E73] border border-[#F5C518]/75'
                    : 'bg-[#0C2E73]/10 text-[#0C2E73] border border-[#0C2E73]/35'
                }`}
              >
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
              <span>{submitting ? 'Submitting…' : 'Submit Enquiry'}</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
