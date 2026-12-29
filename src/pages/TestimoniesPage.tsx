import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Expand, Loader2, Quote } from 'lucide-react';
import { PAGE_HERO_IMAGES, TESTIMONY_SNAPSHOT_IMAGES } from '../config/assets';
import { VERIFIED_TESTIMONIES } from '../data/ministryData';
import { ministryApi } from '../services/api';
import type { TestimonyRecord } from '../types/ministry';
import { PageHero, Reveal, SectionHeading } from '../components/ui/MotionPrimitives';
import { SmartImage } from '../components/ui/SmartImage';
import { LightboxModal, type LightboxEntry } from '../components/ui/LightboxModal';

const TESTIMONY_CATEGORIES = [
  'All',
  'Healing & Deliverance',
  'Divine Protection',
  'Provision & Open Doors',
  'Salvation & Restoration',
  'Answered Prayer',
  'Ministry Impact',
];

export function TestimoniesPage() {
  const [liveRecords, setLiveRecords] = useState<TestimonyRecord[]>([]);
  const [category, setCategory] = useState('All');
  const [lightboxItems, setLightboxItems] = useState<LightboxEntry[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    category: 'Healing & Deliverance',
    testimony: '',
    consentToPublish: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    ministryApi.fetchTestimonies().then((res) => {
      if (res.data?.length) {
        setLiveRecords(res.data);
      }
    });
  }, []);

  const allTestimonies: TestimonyRecord[] = [...VERIFIED_TESTIMONIES, ...liveRecords];
  const filtered =
    category === 'All'
      ? allTestimonies
      : allTestimonies.filter((r) => r.category === category);

  const openPhotoLightbox = (items: LightboxEntry[], index: number) => {
    setLightboxItems(items);
    setLightboxIdx(index);
  };

  const photoTestimonyItems: LightboxEntry[] = TESTIMONY_SNAPSHOT_IMAGES.map((img) => ({
    url: img.url,
    title: 'BRCKN Verified Testimony',
    subtitle: 'Official Ministry Testimony',
  }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || form.testimony.trim().length < 20) {
      setFeedback({
        ok: false,
        text: 'Please provide your name, a valid email address, and your testimony (at least 20 characters).',
      });
      return;
    }
    if (!form.consentToPublish) {
      setFeedback({
        ok: false,
        text: 'Please confirm permission for the Editorial Unit to review your testimony for publication.',
      });
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    const res = await ministryApi.submitTestimony(form);
    setSubmitting(false);
    setFeedback({ ok: res.success, text: res.message });
    if (res.success) {
      setForm({
        name: '',
        email: '',
        category: 'Healing & Deliverance',
        testimony: '',
        consentToPublish: false,
      });
    }
  };

  return (
    <div className="bg-white">
      <PageHero
        kicker="Testimonies"
        title="Verified Stories of God’s Faithfulness"
        subtitle="Authentic accounts of healing, divine protection, open doors, and restoration shared by members of Breach Repairers Christ Kingdom Network."
        imageUrl={PAGE_HERO_IMAGES.testimonies}
        imageAlt="BRCKN Testimonies"
      />

      {/* Unified Testimonies Section — Written + Photo Testimonies Together */}
      <section className="py-16 md:py-24 ash-surface-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Shared Accounts"
              title="Testimonies"
              subtitle="Filter by category to read testimonies of God’s healing, protection, and supernatural provision, or click any testimony image to preview it in full."
            />
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-2 pb-8 border-b border-[#1244A6]/14">
            {TESTIMONY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all min-h-[38px] ${
                  category === cat
                    ? 'bg-[#0C2E73] text-white shadow-md border border-[#F5C518]/75'
                    : 'bg-white/90 text-[#0C2E73] border border-[#1244A6]/14 hover:bg-[#EEF2F9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 glass-panel-light rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-[#0C2E73] text-white border border-[#F5C518]/65 flex items-center justify-center mx-auto mb-4">
                <Quote className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#0C2E73]">
                No Testimonies in This Category Yet
              </h3>
              <p className="mt-2 text-sm text-[#334155]">
                Select “All” above to view all published testimonies, or share your own story below.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-7">
              {filtered.map((rec, idx) => (
                <Reveal key={rec.id} delay={(idx % 2) * 0.06}>
                  <article className="glass-card-light rounded-3xl overflow-hidden h-full flex flex-col">
                    {rec.imageUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          openPhotoLightbox(
                            [
                              {
                                url: rec.imageUrl!,
                                title: rec.title,
                                subtitle: `${rec.author} · ${rec.category}`,
                              },
                            ],
                            0
                          )
                        }
                        className="group relative w-full h-72 sm:h-80 overflow-hidden bg-[#0C2E73] block text-left"
                        aria-label={`Preview photo for ${rec.title}`}
                      >
                        <SmartImage
                          src={rec.imageUrl}
                          alt={rec.title}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[#0C2E73]/0 group-hover:bg-[#0C2E73]/38 group-hover:backdrop-blur-[3px] transition-all duration-300 flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 px-4 py-2.5 rounded-full bg-white/18 backdrop-blur-xl border border-white/80 text-white text-xs font-semibold flex items-center gap-2 shadow-xl">
                            <Expand className="w-4 h-4" />
                            <span>View Full Photo</span>
                          </span>
                        </div>
                      </button>
                    )}

                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#0C2E73]">
                            {rec.category}
                          </span>
                          <span className="text-xs font-medium text-[#4B5563]">
                            {rec.submittedAt}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-xl sm:text-2xl font-bold text-[#0C2E73] leading-snug">
                          {rec.title}
                        </h3>
                        <div className="gold-hairline-left my-4 max-w-[120px]" />
                        <p className="text-sm sm:text-[15px] text-[#0C2E73]/88 leading-relaxed whitespace-pre-line">
                          {rec.body}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#1244A6]/14 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-full bg-[#0C2E73] text-white flex items-center justify-center shrink-0">
                            <Quote className="w-4 h-4" />
                          </span>
                          <div>
                            <p className="text-sm font-bold text-[#0C2E73]">{rec.author}</p>
                            {rec.location && (
                              <p className="text-xs text-[#4B5563]">{rec.location}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* Photo Testimonies joined directly inside the same Testimonies section */}
          {category === 'All' && (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {TESTIMONY_SNAPSHOT_IMAGES.map((img, idx) => (
                <Reveal key={img.id} delay={(idx % 3) * 0.06}>
                  <button
                    type="button"
                    onClick={() => openPhotoLightbox(photoTestimonyItems, idx)}
                    className="group glass-card-light rounded-2xl p-2.5 w-full text-left block"
                    aria-label="Preview testimony image full screen"
                  >
                    <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-[#0C2E73]">
                      <SmartImage
                        src={img.url}
                        alt={img.alt}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#0C2E73]/0 group-hover:bg-[#0C2E73]/40 group-hover:backdrop-blur-[3px] transition-all duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 px-4 py-2.5 rounded-full bg-white/18 backdrop-blur-xl border border-white/80 text-white text-xs font-semibold flex items-center gap-2 shadow-xl">
                          <Expand className="w-4 h-4" />
                          <span>Full Preview</span>
                        </span>
                      </div>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Submission Form — Bold Royal Blue */}
      <section className="py-16 md:py-24 blue-double-bg text-white border-t-2 border-[#F5C518]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-8">
          <Reveal>
            <SectionHeading
              kicker="Share Your Story"
              title="Submit a Testimony"
              subtitle="Submissions are structured for review by the BRCKN Editorial Unit once the PHP/MySQL backend API is connected."
              theme="dark"
              align="center"
            />
          </Reveal>

          <form
            onSubmit={handleSubmit}
            className="mt-10 glass-panel-dark rounded-3xl p-6 sm:p-10 space-y-5"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="ts-name" className="block text-xs font-semibold text-white mb-1.5">
                  Full Name *
                </label>
                <input
                  id="ts-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm bg-white/10 border border-white/25 text-white placeholder:text-white/60 focus:border-[#F5C518] focus:outline-none min-h-[46px]"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="ts-email" className="block text-xs font-semibold text-white mb-1.5">
                  Email Address *
                </label>
                <input
                  id="ts-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm bg-white/10 border border-white/25 text-white placeholder:text-white/60 focus:border-[#F5C518] focus:outline-none min-h-[46px]"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ts-cat" className="block text-xs font-semibold text-white mb-1.5">
                Category
              </label>
              <select
                id="ts-cat"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-sm bg-[#0C2E73] border border-white/25 text-white focus:border-[#F5C518] focus:outline-none min-h-[46px]"
              >
                {TESTIMONY_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ts-body" className="block text-xs font-semibold text-white mb-1.5">
                Your Testimony *
              </label>
              <textarea
                id="ts-body"
                rows={5}
                required
                value={form.testimony}
                onChange={(e) => setForm({ ...form, testimony: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-sm bg-white/10 border border-white/25 text-white placeholder:text-white/60 focus:border-[#F5C518] focus:outline-none"
                placeholder="Share what God has done…"
              />
            </div>

            <label className="flex items-start gap-3 text-xs text-white/85 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consentToPublish}
                onChange={(e) => setForm({ ...form, consentToPublish: e.target.checked })}
                className="mt-0.5 accent-[#F5C518] w-4 h-4 shrink-0"
              />
              <span>
                I grant permission for the BRCKN Editorial Unit to review and verify this testimony prior to any publication.
              </span>
            </label>

            {feedback && (
              <div className="rounded-xl px-4 py-3 text-xs sm:text-sm bg-white/10 border border-[#F5C518]/65 text-white flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <span>{feedback.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="glass-btn-gold rounded-full px-8 py-3.5 text-xs uppercase tracking-[0.06em] w-full sm:w-auto min-h-[46px] disabled:opacity-60"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{submitting ? 'Submitting…' : 'Submit Testimony'}</span>
            </button>
          </form>
        </div>
      </section>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(i) => setLightboxIdx(i)}
        enableZoom
      />
    </div>
  );
}
