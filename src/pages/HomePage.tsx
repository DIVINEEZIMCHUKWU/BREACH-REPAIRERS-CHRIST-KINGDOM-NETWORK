import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Eye,
  FileCheck,
  Globe,
  Play,
  Quote,
  ShieldCheck,
} from 'lucide-react';
import {
  CAC_REGISTRATION_DOCUMENTS,
  CHURCH_IMAGES,
  FEATURED_QUOTES,
  GALLERY_ITEMS,
  HERO_SLIDES,
  MINISTRY_VIDEOS,
  QUOTE_IMAGES,
} from '../config/assets';
import {
  ANNUAL_PROGRAMMES,
  MINISTRY_IDENTITY,
  VERIFIED_TESTIMONIES,
} from '../data/ministryData';
import type { VideoAsset } from '../types/ministry';
import { EASE_PREMIUM, Reveal, SectionHeading } from '../components/ui/MotionPrimitives';
import { SmartImage } from '../components/ui/SmartImage';
import { VideoPlayerModal } from '../components/media/VideoPlayerModal';
import { LightboxModal, type LightboxEntry } from '../components/ui/LightboxModal';

/** Continuous smooth typewriter word locked strictly inside its own line box on every device */
function TypewriterWitness() {
  const word = 'Witnesses.';
  const [text, setText] = useState(word);
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('pausing');

  useEffect(() => {
    let delay = 140;
    if (phase === 'pausing') delay = 1700;
    if (phase === 'deleting') delay = 75;

    const timer = window.setTimeout(() => {
      if (phase === 'pausing') {
        setPhase('deleting');
      } else if (phase === 'deleting') {
        if (text.length > 0) {
          setText((prev) => prev.slice(0, -1));
        } else {
          setPhase('typing');
        }
      } else {
        if (text.length < word.length) {
          setText(word.slice(0, text.length + 1));
        } else {
          setPhase('pausing');
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, phase]);

  return (
    <span className="relative inline-block whitespace-nowrap align-baseline">
      <span className="sr-only">{word}</span>
      {/* In-flow invisible word permanently locks width, height, and baseline across mobile & desktop */}
      <span className="invisible select-none pr-1.5" aria-hidden="true">
        {word}
      </span>
      {/* Out-of-flow animated text shares exact font metrics and line box */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 whitespace-nowrap text-[#FFD84D] pointer-events-none"
      >
        {text || '\u200b'}
        <span className="ml-[2px] inline-block w-[2.5px] sm:w-[3px] h-[0.76em] bg-[#FFD84D] align-[-0.03em] animate-pulse" />
      </span>
    </span>
  );
}

/** Curated homepage gallery selection pulled from the newly supplied church photographs */
const HOMEPAGE_GALLERY = GALLERY_ITEMS.filter(
  (g) => g.category !== 'Leadership & Official Events'
).slice(6, 18);

export function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [activeVideo, setActiveVideo] = useState<VideoAsset | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxEntry[];
    index: number;
    enableZoom?: boolean;
  } | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % FEATURED_QUOTES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const nextHero = () => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevHero = () => setHeroIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const visibleQuotes = [
    FEATURED_QUOTES[quoteIdx % FEATURED_QUOTES.length],
    FEATURED_QUOTES[(quoteIdx + 1) % FEATURED_QUOTES.length],
    FEATURED_QUOTES[(quoteIdx + 2) % FEATURED_QUOTES.length],
    FEATURED_QUOTES[(quoteIdx + 3) % FEATURED_QUOTES.length],
  ];

  const featuredMandates = [
    {
      index: '01',
      title: 'Education',
      subtitle: 'CkED: Spiritual & Secular Education',
      description:
        'Foundation School, Christ Labourers’ Training, CKTI (Schools of Excellence, Integrity, Honour & Power), Christ Kingdom School of Ministry, Enlightened Pacesetters Schools, and Christ Kingdom University (proposed).',
      to: '/education',
      accent: 'bright',
    },
    {
      index: '02',
      title: 'Welfare',
      subtitle: 'CK Foundation International',
      description:
        'Lights from The Light (0–12), Discover YOU (13–19), Transform A Youth (20–65), Senior Citizens For Christ (66+), Monday Mercy Outreach, and Heaven on Earth humanitarian projects.',
      to: '/welfare',
      accent: 'royal',
    },
    {
      index: '03',
      title: 'Media',
      subtitle: 'Christ Kingdom Media',
      description:
        'Discipling the nations through CK-Library, CK-Social Nets, CK-TV, CK-Publication, CK-Music, CK-Theatre, and CK-Studios.',
      to: '/media',
      accent: 'royal',
    },
    {
      index: '04',
      title: 'Ecclesia',
      subtitle: 'Interdenominational Ecclesia',
      description:
        'Global intercessory teams, apostolic missions, weekly and annual programmes, twenty official service units, and IST church planting hierarchy.',
      to: '/ecclesia',
      accent: 'bright',
    },
  ];

  return (
    <div className="bg-white">
      {/* SECTION 1: CINEMATIC HERO — Visible Sliding Background Photography */}
      <section className="relative min-h-[82vh] sm:min-h-[88vh] flex items-end sm:items-center pt-24 sm:pt-28 pb-10 sm:pb-16 overflow-hidden bg-[#103F9A]">
        <div
          className="absolute inset-0 flex h-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{
            width: `${HERO_SLIDES.length * 100}%`,
            transform: `translateX(-${(heroIdx * 100) / HERO_SLIDES.length}%)`,
          }}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className="relative h-full shrink-0"
              style={{ width: `${100 / HERO_SLIDES.length}%` }}
            >
              <SmartImage
                src={slide.url}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Clean, luminous Royal Blue scrims so hero photos remain bright & vivid */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0C2E73]/56 via-[#1244A6]/26 to-[#0C2E73]/12 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0C2E73]/64 via-transparent to-[#0C2E73]/20 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_PREMIUM }}
            className="glass-panel-dark rounded-3xl p-5 sm:p-10 lg:p-12 max-w-3xl"
          >
            <p className="text-[11px] sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-white/90 mb-3 sm:mb-4">
              {MINISTRY_IDENTITY.fullName.replace(' INC.', '')}
            </p>
            <h1 className="font-display text-wrap text-[clamp(1.55rem,4.3vw,3.65rem)] font-bold leading-[1.24] sm:leading-[1.16] tracking-[-0.02em] text-white drop-shadow-sm">
              Healing Men Into Their Uniqueness in Christ{' '}
              <span className="whitespace-nowrap">
                as <TypewriterWitness />
              </span>
            </h1>
            <div className="gold-hairline-left my-5 sm:my-6 max-w-sm" />
            <p className="relative text-[14px] sm:text-lg font-normal leading-relaxed text-white/95 max-w-2xl">
              {MINISTRY_IDENTITY.supportingText}
            </p>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <Link
                to="/about"
                className="glass-btn-gold rounded-full px-6 py-3.5 text-xs sm:text-[13px] tracking-[0.06em] uppercase min-h-[46px]"
              >
                <span>Discover Our Mandate</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/ecclesia"
                className="glass-btn rounded-full px-6 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.06em] uppercase min-h-[46px]"
              >
                Explore BRCKN
              </Link>
              <Link
                to="/become-a-member"
                className="glass-btn-royal rounded-full px-6 py-3.5 text-xs sm:text-[13px] tracking-[0.06em] uppercase min-h-[46px]"
              >
                Become a Member
              </Link>
            </div>
          </motion.div>

          {/* Carousel Controls */}
          <div className="mt-7 flex items-center justify-between gap-4 max-w-3xl">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slide indicators">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === heroIdx}
                  aria-label={`View slide ${idx + 1}`}
                  onClick={() => setHeroIdx(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === heroIdx
                      ? 'w-10 bg-[#F5C518]'
                      : 'w-4 bg-white/55 hover:bg-white/85'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevHero}
                aria-label="Previous hero slide"
                className="glass-btn rounded-full w-11 h-11 p-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextHero}
                aria-label="Next hero slide"
                className="glass-btn rounded-full w-11 h-11 p-0"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WELCOME TO BRCKN */}
      <section className="py-16 md:py-24 bg-white ash-surface-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Welcome"
              title="Welcome to Breach Repairers"
              subtitle="An apostolic and evangelistic network committed to restoration, sound doctrine, discipleship, humanitarian service, and raising pacesetters across the nations."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { index: '01', label: 'Our Message', text: MINISTRY_IDENTITY.message },
              {
                index: '02',
                label: 'Our Faith',
                text: 'The Revealed Word of God from the Scriptures (Bible).',
              },
              { index: '03', label: 'Our Role Model', text: MINISTRY_IDENTITY.roleModel },
            ].map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.08}>
                <article
                  className="glass-card-light rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between border-t-4 border-t-[#1244A6]"
                >
                  <div>
                    <p
                      className={`text-xs font-semibold tracking-[0.2em] uppercase ${
                        idx === 1 ? 'text-[#5B2CA0]' : 'text-[#0C2E73]'
                      }`}
                    >
                      {item.index} · {item.label}
                    </p>
                    <div className="gold-hairline-left my-4 max-w-[120px]" />
                    <p className="text-base sm:text-lg font-semibold leading-snug text-[#0C2E73]">
                      {item.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR VISION — Luminous Vibrant Blue Architectural Presentation */}
      <section className="relative py-16 md:py-26 overflow-hidden blue-double-bg text-white border-y-2 border-[#F5C518]/50">
        <div className="absolute inset-0 pointer-events-none">
          <SmartImage
            src={CHURCH_IMAGES.gathering2}
            alt="BRCKN Vision Backdrop"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover opacity-[0.07]"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.26em] uppercase text-white/90">
              Our Vision
            </span>
            <h2 className="font-display mt-4 sm:mt-5 text-[clamp(1.75rem,4.1vw,3.3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-white max-w-4xl mx-auto">
              {MINISTRY_IDENTITY.vision}
            </h2>
            <div className="gold-hairline max-w-md mx-auto my-6 sm:my-8" />
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/80 mb-5">
              Supporting Scriptures
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 sm:gap-x-5 sm:gap-y-3 text-sm sm:text-base font-semibold text-white">
              {MINISTRY_IDENTITY.visionScriptures.map((ref, idx) => (
                <span key={ref} className="flex items-center gap-4 sm:gap-5">
                  <span>{ref}</span>
                  {idx < MINISTRY_IDENTITY.visionScriptures.length - 1 && (
                    <span className="text-white/45" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: OUR MISSION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Our Mission"
              title="Four Pillars of Kingdom Advancement"
              subtitle="The official mission statements guiding our apostolic, evangelistic, educational, media, and humanitarian work worldwide."
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {MINISTRY_IDENTITY.missionStatements.map((statement, idx) => (
              <Reveal key={idx} delay={idx * 0.07}>
                <div className="glass-card-light rounded-2xl p-7 sm:p-8 h-full flex gap-5">
                  <span className="font-display text-3xl font-bold text-[#0C2E73] tabular-nums shrink-0 leading-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="space-y-3">
                    <p className="text-[15px] sm:text-base font-medium leading-relaxed text-[#1F2937]">
                      {statement}
                    </p>
                    <div className="gold-hairline-left max-w-[110px]" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CORE VALUES — Pure Royal Blue */}
      <section className="py-16 md:py-24 royal-double-bg text-white border-y border-[#F5C518]/35">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Our Standard"
              title="Core Values"
              subtitle="Reflected in the four blocks of our emblem and the character of every disciple, worker, and minister."
              theme="dark"
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MINISTRY_IDENTITY.coreValues.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.08}>
                <div className="glass-card-dark rounded-2xl p-7 h-full text-center flex flex-col items-center">
                  <span className="text-xs font-semibold tracking-[0.22em] text-white/80 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-bold tracking-[0.06em] text-white">
                    {val.title}
                  </h3>
                  <div className="gold-hairline w-16 my-4" />
                  <p className="text-sm font-normal leading-relaxed text-white/90">
                    {val.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: DISCOVER OUR MANDATE — Clean Typographic Architectural Cards */}
      <section className="py-16 md:py-24 bg-white ash-surface-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Operational Blocs"
              title="Discover Our Mandate"
              subtitle="Explore the four core institutional arms through which BRCKN educates, serves, broadcasts, and builds the Ecclesia."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
            {featuredMandates.map((bloc, idx) => (
              <Reveal key={bloc.title} delay={idx * 0.08}>
                <Link
                  to={bloc.to}
                  className={`group rounded-3xl p-7 sm:p-10 h-full flex flex-col justify-between gap-6 ${
                    bloc.accent === 'bright'
                      ? 'glass-card-blue text-white'
                      : 'bg-[#103F9A] text-white border-[1.5px] border-white/18 hover:border-[#F5C518] shadow-[0_16px_38px_rgba(9,34,86,0.24)] transition-all duration-200 hover:-translate-y-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold tracking-[0.2em] uppercase text-white/85">
                        {bloc.subtitle}
                      </span>
                      <span className="font-display text-2xl font-bold text-white/75 tabular-nums">
                        {bloc.index}
                      </span>
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mt-3">
                      {bloc.title}
                    </h3>
                    <div className="gold-hairline-left my-5 max-w-[140px]" />
                    <p className="text-sm sm:text-[15px] font-normal leading-relaxed text-white/92">
                      {bloc.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-white group-hover:underline underline-offset-4 transition-all">
                    Explore {bloc.title}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: OFFICIAL CAC REGISTERED DOCUMENTS — Credibility & Authenticity */}
      <section className="py-16 md:py-24 bg-[#EEF2F9]/50 border-y border-[#1244A6]/14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                kicker="Institutional Credibility"
                title="Official CAC Registration Documents"
                subtitle="Breach Repairers Christ Kingdom Network is legally incorporated in Nigeria with the Corporate Affairs Commission. Inspect our unmodified official certificates below."
              />
            </Reveal>
            <Link to="/about#legal-registration" className="glass-btn-royal rounded-full px-6 py-3 text-xs min-h-[44px]">
              View Full Legal Profile
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="glass-card-light rounded-2xl p-5 sm:p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#0C2E73] text-white flex items-center justify-center shrink-0">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
                  Registered Name
                </p>
                <p className="mt-1 text-sm font-bold text-[#0C2E73]">
                  {MINISTRY_IDENTITY.cacRegisteredName}
                </p>
              </div>
            </div>
            <div className="glass-card-light rounded-2xl p-5 sm:p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#103F9A] text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5B2CA0]">
                  CAC Registration No.
                </p>
                <p className="mt-1 text-lg font-bold text-[#0C2E73] tabular-nums">
                  {MINISTRY_IDENTITY.cacRegNumber}
                </p>
              </div>
            </div>
            <div className="glass-card-light rounded-2xl p-5 sm:p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#0C2E73] text-white flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
                  Date of Incorporation
                </p>
                <p className="mt-1 text-sm font-bold text-[#0C2E73]">
                  {MINISTRY_IDENTITY.cacIncorporationDate}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
            {CAC_REGISTRATION_DOCUMENTS.map((doc, idx) => (
              <Reveal key={doc.id} delay={idx * 0.08}>
                <div className="glass-card-light rounded-2xl overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        items: CAC_REGISTRATION_DOCUMENTS.map((d) => ({
                          url: d.url,
                          title: d.title,
                          subtitle: d.subtitle,
                        })),
                        index: idx,
                        enableZoom: true,
                      })
                    }
                    className="group relative bg-white p-3 w-full text-left"
                    aria-label={`Preview ${doc.title} full screen`}
                  >
                    <SmartImage
                      src={doc.url}
                      alt={doc.alt}
                      className="w-full rounded-xl bg-[#EEF2F9]/50"
                      aspectClassName="aspect-[3/4]"
                      imgClassName="w-full h-full object-contain bg-white"
                    />
                    <div className="absolute inset-0 bg-[#0C2E73]/0 group-hover:bg-[#0C2E73]/38 group-hover:backdrop-blur-[3px] transition-all duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-300 glass-btn-gold rounded-full px-5 py-2.5 text-xs">
                        <Eye className="w-4 h-4" />
                        Inspect Certificate
                      </span>
                    </div>
                  </button>
                  <div className="p-5 sm:p-6 flex items-center justify-between gap-4 border-t border-[#1244A6]/14">
                    <div>
                      <h3 className="text-base font-bold text-[#0C2E73]">{doc.title}</h3>
                      <p className="text-xs text-[#4B5563] mt-1">{doc.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          items: CAC_REGISTRATION_DOCUMENTS.map((d) => ({
                            url: d.url,
                            title: d.title,
                            subtitle: d.subtitle,
                          })),
                          index: idx,
                          enableZoom: true,
                        })
                      }
                      className="glass-btn-royal rounded-lg px-4 py-2 text-xs shrink-0"
                    >
                      Zoom View
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CHURCH GALLERY HIGHLIGHTS */}
      <section className="py-16 md:py-24 bg-white ash-surface-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                kicker="Ministry Moments"
                title="Church Gallery"
                subtitle="A glimpse into our worship gatherings, outreach initiatives, conferences, and discipleship community."
              />
            </Reveal>
            <Link to="/gallery" className="glass-btn-royal rounded-full px-6 py-3 text-xs min-h-[44px]">
              Open Full Gallery ({GALLERY_ITEMS.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {HOMEPAGE_GALLERY.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 4) * 0.04}>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      items: HOMEPAGE_GALLERY.map((g) => ({
                        url: g.url,
                        title: g.title,
                        subtitle: g.category,
                      })),
                      index: idx,
                      enableZoom: true,
                    })
                  }
                  aria-label="Preview church photograph full screen"
                  className="group glass-card-light rounded-2xl p-2 w-full text-left block"
                >
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#0C2E73]">
                    <SmartImage
                      src={item.url}
                      alt={item.alt}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0C2E73]/0 group-hover:bg-[#0C2E73]/38 group-hover:backdrop-blur-[3px] transition-all duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/70 flex items-center justify-center shadow-lg">
                        <Expand className="w-4 h-4 text-white" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: FEATURED MEDIA */}
      <section className="py-16 md:py-24 royal-double-bg text-white border-y border-white/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                kicker="Christ Kingdom Media"
                title="Featured Broadcasts"
                subtitle="Watch selected ministry recordings directly inside BRCKN.ORG with seamless full-screen playback."
                theme="dark"
              />
            </Reveal>
            <Link to="/media#tv" className="glass-btn rounded-full px-6 py-3 text-xs font-medium min-h-[44px]">
              Open Media Centre
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {MINISTRY_VIDEOS.slice(0, 3).map((video, idx) => (
              <Reveal key={video.id} delay={idx * 0.08}>
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="group glass-card-dark rounded-2xl overflow-hidden text-left w-full h-full flex flex-col"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <SmartImage
                      src={video.posterUrl}
                      alt={video.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#103F9A]/40 group-hover:bg-[#103F9A]/22 transition-colors flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-[#0C2E73] border-2 border-white shadow-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#103F9A]">
                        <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1">
                    <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/80">
                      {video.category} · 0{video.index}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-white">{video.title}</h3>
                    <p className="mt-2 text-sm font-normal text-white/88">{video.description}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: UPCOMING ANNUAL PROGRAMMES */}
      <section className="py-16 md:py-24 bg-[#EEF2F9]/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                kicker="Calendar"
                title="Annual Programmes"
                subtitle="Recurring annual gatherings across the twelve months. Specific dates and flyers are published prior to each programme."
              />
            </Reveal>
            <Link to="/events" className="glass-btn-royal rounded-full px-6 py-3 text-xs min-h-[44px]">
              View Events & Flyers
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ANNUAL_PROGRAMMES.slice(0, 4).map((ev, idx) => (
              <Reveal key={ev.month} delay={idx * 0.06}>
                <article className="glass-card-light-static rounded-2xl p-6 h-full flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0C2E73]">
                      {ev.month}
                    </p>
                    <div className="gold-hairline-left my-3.5 max-w-[90px]" />
                    <h3 className="text-lg font-bold leading-snug text-[#0C2E73]">
                      {ev.programme}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#334155] leading-relaxed">
                      {ev.focus}
                    </p>
                  </div>
                  <p className="mt-5 text-xs font-medium text-[#4B5563]">
                    Recurring annual programme
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: TESTIMONIES SHOWCASE */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                kicker="Testimonies"
                title="Authentic Stories of Restoration & Grace"
                subtitle="Read real, verified accounts of healing, divine protection, and open doors experienced within the BRCKN family."
              />
            </Reveal>
            <Link
              to="/testimonies"
              className="glass-btn-royal rounded-full px-6 py-3 text-xs uppercase tracking-[0.06em] shrink-0 min-h-[44px]"
            >
              Read All Testimonies
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {VERIFIED_TESTIMONIES.slice(0, 2).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <article className="glass-card-light rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#0C2E73] flex items-center gap-2">
                        <Quote className="w-3.5 h-3.5 text-[#0C2E73]" />
                        <span>{item.category}</span>
                      </p>
                      <span className="text-xs text-[#4B5563]">{item.submittedAt}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#0C2E73]">{item.title}</h3>
                    <div className="gold-hairline-left my-4 max-w-[100px]" />
                    <p className="text-sm text-[#334155] leading-relaxed line-clamp-4">
                      {item.body}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#1244A6]/14">
                    <p className="text-xs font-semibold text-[#0C2E73]">
                      {item.author}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                    <Link
                      to="/testimonies"
                      className="text-xs font-semibold text-[#0C2E73] hover:underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      Full Story
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: FEATURED QUOTES — Thin Double Lines Matching the Footer */}
      <section className="py-16 md:py-24 royal-double-bg text-white border-y border-white/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                kicker="Inspirational Collection"
                title="Featured Quotes"
                subtitle="A rotating showcase from the official BRCKN inspirational quote image archive."
                theme="dark"
              />
            </Reveal>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() =>
                  setQuoteIdx((p) => (p - 1 + FEATURED_QUOTES.length) % FEATURED_QUOTES.length)
                }
                aria-label="Previous quotes"
                className="glass-btn rounded-full w-11 h-11 p-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setQuoteIdx((p) => (p + 1) % FEATURED_QUOTES.length)}
                aria-label="Next quotes"
                className="glass-btn rounded-full w-11 h-11 p-0"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <Link to="/quotes" className="glass-btn-gold rounded-full px-5 py-2.5 text-xs min-h-[44px]">
                All {QUOTE_IMAGES.length} Quotes
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleQuotes.map((item, slotIdx) => (
              <motion.button
                key={`${item.id}-${slotIdx}`}
                type="button"
                initial={{ opacity: 0.65, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                onClick={() =>
                  setLightboxState({
                    items: FEATURED_QUOTES.map((q) => ({
                      url: q.url,
                      title: 'BRCKN Inspirational Quote',
                      subtitle: 'Official Quote Archive',
                    })),
                    index: FEATURED_QUOTES.findIndex((q) => q.id === item.id),
                    enableZoom: true,
                  })
                }
                aria-label="Preview inspirational quote"
                className="glass-card-dark rounded-2xl p-2.5 text-left group relative overflow-hidden"
              >
                <div className="relative rounded-xl overflow-hidden">
                  <SmartImage
                    src={item.url}
                    alt={item.alt}
                    aspectClassName="aspect-square"
                    className="rounded-xl"
                    imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0C2E73]/0 group-hover:bg-[#0C2E73]/38 group-hover:backdrop-blur-[3px] transition-all duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/70 shadow-lg flex items-center justify-center">
                      <Expand className="w-5 h-5 text-white" />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13: MEMBERSHIP INVITATION — Deep Pure Royal Blue */}
      <section className="relative py-16 md:py-24 blue-double-bg text-white overflow-hidden border-t-2 border-[#F5C518]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <div className="bg-white/8 backdrop-blur-md border border-white/25 rounded-3xl p-6 sm:p-14 shadow-2xl">
              <p className="text-xs font-bold tracking-[0.24em] uppercase text-white/85">
                Join The Family
              </p>
              <h2 className="font-display mt-3 sm:mt-4 text-[clamp(1.75rem,4vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.015em] text-white">
                Become Part of the Kingdom Mandate.
              </h2>
              <div className="gold-hairline max-w-xs mx-auto my-5 sm:my-6" />
              <p className="text-[14px] sm:text-base font-light leading-relaxed text-white/95 max-w-2xl mx-auto">
                BRCKN welcomes individuals who align with its Christian faith, salvation in Christ Jesus, the supreme authority of God’s Word, active participation, stewardship, intercession, and soul-winning.
              </p>
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
                <Link
                  to="/become-a-member"
                  className="glass-btn-gold rounded-full px-8 py-3.5 text-xs sm:text-sm uppercase tracking-[0.06em] min-h-[46px]"
                >
                  Become a Member
                </Link>
                <Link
                  to="/contact#give-partner"
                  className="glass-btn rounded-full px-7 py-3.5 text-xs sm:text-sm uppercase tracking-[0.06em] min-h-[46px]"
                >
                  Give / Partner
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <LightboxModal
        items={lightboxState?.items ?? []}
        activeIndex={lightboxState ? lightboxState.index : null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(i) =>
          setLightboxState((prev) => (prev ? { ...prev, index: i } : null))
        }
        enableZoom={lightboxState?.enableZoom ?? true}
      />
    </div>
  );
}
