import { useState } from 'react';
import { Eye, FileCheck, Globe, ShieldCheck } from 'lucide-react';
import {
  BRCKN_LOGO_URL,
  CAC_REGISTRATION_DOCUMENTS,
  PAGE_HERO_IMAGES,
} from '../config/assets';
import {
  FAMILY_SONG_STANZAS,
  GLOBAL_LOCATIONS,
  LOGO_MEANINGS,
  MINISTRY_IDENTITY,
  ORIGIN_TIMELINE,
  PARTNERSHIPS,
  PROPHECIES,
} from '../data/ministryData';
import { PageHero, Reveal, SectionHeading } from '../components/ui/MotionPrimitives';
import { SmartImage } from '../components/ui/SmartImage';
import { LightboxModal } from '../components/ui/LightboxModal';

export function AboutPage() {
  const [docIndex, setDocIndex] = useState<number | null>(null);

  return (
    <div className="bg-white">
      <PageHero
        kicker="Our Story"
        title="About Breach Repairers Christ Kingdom Network"
        subtitle="Preserving our founding encounters, apostolic mandate, institutional registration, emblem symbolism, family song, and global partnerships."
        imageUrl={PAGE_HERO_IMAGES.about}
        imageAlt="Breach Repairers Christ Kingdom Network assembly"
      />

      {/* Anchor strip */}
      <div className="sticky top-[60px] sm:top-[64px] z-30 bg-[#0C2E73]/96 backdrop-blur-lg border-b border-white/20 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center gap-5 sm:gap-6 py-3 text-xs font-medium text-white whitespace-nowrap">
          {[
            { label: 'Origin & History', href: '#origin' },
            { label: 'Vision & Mission', href: '#vision-mission' },
            { label: 'Faith & Role Model', href: '#faith' },
            { label: 'Core Values', href: '#core-values' },
            { label: 'Prophecies', href: '#prophecies' },
            { label: 'Our Logo', href: '#logo' },
            { label: 'Family Song', href: '#family-song' },
            { label: 'Legal Registration', href: '#legal-registration' },
            { label: 'Partnerships', href: '#partnerships' },
          ].map((a) => (
            <a
              key={a.href}
              href={a.href}
              className="hover:text-white transition-colors shrink-0"
            >
              {a.label}
            </a>
          ))}
        </div>
      </div>

      {/* Origin & Historical Timeline */}
      <section id="origin" className="py-20 md:py-28 scroll-mt-28 ash-surface-grid">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Origin & History"
              title="Recorded Milestones & Founding Encounters"
              subtitle="Documented word-for-word from the official ministry record of Breach Repairers Christ Kingdom Network Inc."
            />
          </Reveal>

          <div className="mt-14 relative space-y-8">
            <div
              className="hidden sm:block absolute left-5 top-2 bottom-2 w-0.5 bg-[#0C2E73]/25"
              aria-hidden="true"
            />
            {ORIGIN_TIMELINE.map((item, idx) => (
              <Reveal key={item.date} delay={idx * 0.06}>
                <article className="relative sm:pl-16">
                  <div
                    className="hidden sm:flex absolute left-0 top-6 w-10 h-10 rounded-full items-center justify-center bg-[#0C2E73] text-white text-xs font-bold border border-[#F5C518]/80 shadow-md tabular-nums"
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </div>
                  <div className="glass-card-light rounded-2xl p-6 sm:p-8">
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5B2CA0]">
                      {item.date}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-[#0C2E73]">{item.title}</h3>
                    <div className="gold-hairline-left my-4 max-w-[120px]" />
                    <p className="text-[15px] leading-relaxed text-[#1F2937]">{item.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision-mission" className="py-20 md:py-28 royal-double-bg text-white border-y border-[#F5C518]/35 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Mandate"
              title="Vision & Mission"
              theme="dark"
            />
          </Reveal>
          <div className="mt-10 glass-panel-dark rounded-3xl p-7 sm:p-11">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-white">
              Vision Statement
            </p>
            <h3 className="mt-3 text-2xl sm:text-3xl font-bold font-display text-white leading-snug">
              {MINISTRY_IDENTITY.vision}
            </h3>
            <p className="mt-4 text-sm text-white/95">
              {MINISTRY_IDENTITY.visionScriptures.join(' · ')}
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {MINISTRY_IDENTITY.missionStatements.map((m, idx) => (
              <Reveal key={idx} delay={idx * 0.06}>
                <div className="glass-card-dark rounded-2xl p-6 sm:p-7 h-full">
                  <span className="text-xs font-semibold tracking-[0.2em] text-white tabular-nums">
                    Mission 0{idx + 1}
                  </span>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/95">{m}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Faith, Message & Role Model */}
      <section id="faith" className="py-20 md:py-24 bg-[#EEF2F9]/50 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Our Message', text: MINISTRY_IDENTITY.message },
              { label: 'The Faith', text: MINISTRY_IDENTITY.faith },
              { label: 'Our Role Model', text: MINISTRY_IDENTITY.roleModel },
            ].map((b) => (
              <div key={b.label} className="glass-card-light rounded-2xl p-8">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0C2E73]">
                  {b.label}
                </p>
                <div className="gold-hairline-left my-4 max-w-[100px]" />
                <p className="text-lg font-semibold text-[#0C2E73] leading-snug">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section id="core-values" className="py-20 md:py-24 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading kicker="Values" title="Core Values" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MINISTRY_IDENTITY.coreValues.map((v, i) => (
              <div key={v.title} className="glass-card-light rounded-2xl p-7">
                <span className="text-xs font-semibold text-[#0C2E73] tabular-nums">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold tracking-[0.04em] text-[#0C2E73]">
                  {v.title}
                </h3>
                <div className="gold-hairline-left my-3 max-w-[80px]" />
                <p className="text-sm leading-relaxed text-[#334155]">{v.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prophecies — Luminous Vibrant Blue */}
      <section id="prophecies" className="py-16 md:py-26 blue-double-bg text-white scroll-mt-28 border-y-2 border-[#F5C518]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Prophetic Word"
              title="Prophecies"
              subtitle="Recorded prophetic instructions preserved exactly as documented in the ministry source record."
              theme="dark"
            />
          </Reveal>
          <div className="mt-10 sm:mt-12 space-y-6">
            {PROPHECIES.map((prop) => (
              <Reveal key={prop.date}>
                <blockquote className="bg-white/10 backdrop-blur-md border-[1.5px] border-white/55 rounded-3xl p-6 sm:p-11 shadow-xl">
                  <p className="text-xs font-bold tracking-[0.22em] uppercase text-white">
                    {prop.title} · {prop.date}
                  </p>
                  <div className="gold-hairline-left my-5 max-w-xs" />
                  <p className="text-[15px] sm:text-lg font-light italic leading-relaxed text-white">
                    {prop.text}
                  </p>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Logo Explanation */}
      <section id="logo" className="py-20 md:py-28 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Visual Emblem"
              title="Our Logo & Symbolism"
              subtitle="The simplified official logo describing what the Lord showed us from the beginning and what the vision entails."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0C2E73] border border-white/40 shadow-[0_24px_64px_rgba(12,46,115,0.26)]">
                <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-[#F5C518]/85 shadow-xl bg-[#0C2E73]">
                  <img
                    src={BRCKN_LOGO_URL}
                    alt="Official BRCKN Ministry Logo"
                    className="w-full h-full object-cover scale-[1.14]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {LOGO_MEANINGS.map((m) => (
                <div key={m.symbol} className="glass-card-light rounded-2xl p-6">
                  <h3 className="text-sm font-bold tracking-[0.06em] uppercase text-[#0C2E73]">
                    {m.symbol}
                  </h3>
                  <div className="gold-hairline-left my-3 max-w-[80px]" />
                  <p className="text-sm leading-relaxed text-[#0C2E73]/85">{m.meaning}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Family Song */}
      <section id="family-song" className="py-20 md:py-28 bg-[#EEF2F9]/50 scroll-mt-28">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Anthem"
              title="Our Family Song"
              subtitle="Preserved in its complete original wording."
              align="center"
            />
          </Reveal>
          <div className="mt-12 glass-panel-light rounded-3xl p-8 sm:p-12 space-y-8">
            {FAMILY_SONG_STANZAS.map((stanza) => (
              <div
                key={stanza.heading}
                className={
                  stanza.isChorus
                    ? 'py-6 px-5 sm:px-8 rounded-2xl bg-gradient-to-r from-[#092256] via-[#0C2E73] to-[#092256] text-white text-center border-2 border-white/70 shadow-lg'
                    : 'text-center'
                }
              >
                <p
                  className={`text-xs font-semibold tracking-[0.22em] uppercase mb-3 ${
                    stanza.isChorus ? 'text-white' : 'text-[#5B2CA0]'
                  }`}
                >
                  {stanza.heading}
                </p>
                <div className="space-y-1.5">
                  {stanza.lines.map((line, i) => (
                    <p
                      key={i}
                      className={`text-base sm:text-lg ${
                        stanza.isChorus
                          ? 'font-semibold text-white'
                          : 'font-normal text-[#0C2E73]'
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal Registration & Official CAC Documents */}
      <section
        id="legal-registration"
        className="py-20 md:py-28 royal-double-bg text-white border-y border-[#F5C518]/35 scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Institutional Credibility"
              title="Legal Registration & CAC Documents"
              subtitle="Official registration records preserved unmodified to affirm the legal standing of Breach Repairers Christ Kingdom Network."
              theme="dark"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="glass-card-dark rounded-2xl p-6">
              <FileCheck className="w-5 h-5 text-white mb-3" />
              <p className="text-xs uppercase tracking-[0.16em] text-white/75">
                Registered Name
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">
                {MINISTRY_IDENTITY.cacRegisteredName}
              </p>
            </div>
            <div className="glass-card-dark rounded-2xl p-6">
              <ShieldCheck className="w-5 h-5 text-white mb-3" />
              <p className="text-xs uppercase tracking-[0.16em] text-white/75">
                CAC Registration Number
              </p>
              <p className="mt-1.5 text-lg font-bold text-white tabular-nums">
                {MINISTRY_IDENTITY.cacRegNumber}
              </p>
            </div>
            <div className="glass-card-dark rounded-2xl p-6">
              <Globe className="w-5 h-5 text-white mb-3" />
              <p className="text-xs uppercase tracking-[0.16em] text-white/75">
                Date of Incorporation
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">
                {MINISTRY_IDENTITY.cacIncorporationDate}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {CAC_REGISTRATION_DOCUMENTS.map((doc, idx) => (
              <Reveal key={doc.id} delay={idx * 0.08}>
                <div className="glass-card-dark rounded-2xl overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() => setDocIndex(idx)}
                    className="group relative bg-white p-3 w-full text-left"
                    aria-label={`Preview ${doc.title} full screen`}
                  >
                    <SmartImage
                      src={doc.url}
                      alt={doc.alt}
                      className="w-full rounded-lg bg-[#EEF2F9]/50"
                      aspectClassName="aspect-[3/4]"
                      imgClassName="w-full h-full object-contain bg-white"
                    />
                    <div className="absolute inset-0 bg-[#0C2E73]/0 group-hover:bg-[#0C2E73]/40 group-hover:backdrop-blur-[3px] transition-all duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-300 glass-btn-gold rounded-full px-5 py-2.5 text-xs">
                        <Eye className="w-4 h-4" />
                        Inspect Document
                      </span>
                    </div>
                  </button>
                  <div className="p-6 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-base font-semibold text-white">{doc.title}</h3>
                      <p className="text-xs text-white/80 mt-1">{doc.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDocIndex(idx)}
                      className="glass-btn rounded-lg px-4 py-2 text-xs font-medium shrink-0"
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

      {/* Partnerships & Locations */}
      <section id="partnerships" className="py-20 md:py-28 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <SectionHeading
              kicker="Ecosystem"
              title="Partnerships"
              subtitle="Organisations, arms, and proposed institutions connected to the BRCKN vision."
            />
            <ul className="mt-8 space-y-3">
              {PARTNERSHIPS.map((p, idx) => (
                <li
                  key={p}
                  className="glass-card-light rounded-xl px-6 py-4 flex items-center gap-4 text-[15px] font-medium text-[#0C2E73]"
                >
                  <span className="text-xs font-semibold text-[#0C2E73] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading
              kicker="Global Expansion"
              title="Locations & Vision"
              subtitle="Our documented vision for global presence and continental gatherings."
            />
            <div className="mt-8 space-y-4">
              {GLOBAL_LOCATIONS.map((loc) => (
                <div
                  key={loc}
                  className="glass-card-light rounded-2xl p-7 text-base font-semibold text-[#0C2E73]"
                >
                  {loc}
                </div>
              ))}
              <div className="rounded-2xl p-7 bg-[#EEF2F9]/50/60 border border-[#1244A6]/14 text-sm leading-relaxed text-[#0C2E73]/85 space-y-2">
                <p>
                  <span className="font-semibold text-[#0C2E73]">Head Office:</span> Opposite National primary health care center off bus stop 8 old road Nekede, Owerri, Imo State, Nigeria.
                </p>
                <p className="text-[#334155]">
                  Formerly known as {MINISTRY_IDENTITY.formerNames.join(' and ')}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={CAC_REGISTRATION_DOCUMENTS.map((d) => ({
          url: d.url,
          title: d.title,
          subtitle: d.subtitle,
        }))}
        activeIndex={docIndex}
        onClose={() => setDocIndex(null)}
        onChangeIndex={(i) => setDocIndex(i)}
        enableZoom
      />
    </div>
  );
}
