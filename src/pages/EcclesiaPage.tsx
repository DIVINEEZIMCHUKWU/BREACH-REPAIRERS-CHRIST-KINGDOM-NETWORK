import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Globe, Shield, Users } from 'lucide-react';
import { PAGE_HERO_IMAGES } from '../config/assets';
import {
  ANNUAL_PROGRAMMES,
  CHURCH_PLANTING_HIERARCHY,
  CHURCH_PLANTING_RULES,
  ECCLESIA_MATTERS,
  INTERCESSORY_LEVELS,
  MISSION_STRATEGIES,
  MONTHLY_PROGRAMME,
  SERVICE_UNITS,
  WEEKLY_PROGRAMMES,
} from '../data/ministryData';
import { PageHero, Reveal, SectionHeading } from '../components/ui/MotionPrimitives';

export function EcclesiaPage() {
  const [openUnit, setOpenUnit] = useState<number | null>(1);
  const [selectedMonth, setSelectedMonth] = useState<number>(0);

  return (
    <div className="bg-white">
      <PageHero
        kicker="Interdenominational Ecclesia"
        title="Operations, Programmes & Service Units"
        subtitle="Intercessory teams, global missions, weekly and annual gatherings, twenty service units, IST church planting structure, and documented ministry ordinances."
        imageUrl={PAGE_HERO_IMAGES.ecclesia}
        imageAlt="BRCKN Interdenominational Ecclesia"
      />

      {/* Sticky Sub-navigation */}
      <div className="sticky top-[60px] sm:top-[64px] z-30 bg-[#0C2E73]/96 backdrop-blur-lg border-b border-white/20 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center gap-5 sm:gap-6 py-3 text-xs font-medium text-white whitespace-nowrap">
          {[
            { label: 'Intercessory Teams', href: '#intercessory' },
            { label: 'Missions', href: '#missions' },
            { label: 'Weekly Programmes', href: '#weekly' },
            { label: 'Annual Programmes', href: '#annual' },
            { label: 'Service Units (20)', href: '#service-units' },
            { label: 'Church Planting', href: '#church-planting' },
            { label: 'Ordinances & Policies', href: '#ordinances' },
          ].map((a) => (
            <a key={a.href} href={a.href} className="hover:text-white transition-colors shrink-0">
              {a.label}
            </a>
          ))}
        </div>
      </div>

      {/* Intercessory Teams & Missions */}
      <section className="py-20 md:py-28 ash-surface-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div id="intercessory" className="scroll-mt-28">
            <div className="glass-card-light rounded-3xl p-8 sm:p-10 h-full">
              <Shield className="w-6 h-6 text-[#0C2E73] mb-4" />
              <h2 className="text-2xl font-bold text-[#0C2E73]">
                Intercessory Teams (Sunday to Saturday)
              </h2>
              <div className="gold-hairline-left my-4 max-w-[120px]" />
              <p className="text-sm text-[#334155] mb-6">
                Coordinated uninterrupted covenant hours of prayer operating from local to global levels:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INTERCESSORY_LEVELS.map((lvl, idx) => (
                  <div
                    key={lvl}
                    className="rounded-xl px-4 py-3 bg-[#EEF2F9]/50 border border-[#1244A6]/14 flex items-center gap-3 text-sm font-semibold text-[#0C2E73]"
                  >
                    <span className="text-xs font-semibold text-[#0C2E73] tabular-nums">0{idx + 1}</span>
                    <span>{lvl}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div id="missions" className="scroll-mt-28">
            <div className="glass-card-light rounded-3xl p-8 sm:p-10 h-full">
              <Globe className="w-6 h-6 text-[#0C2E73] mb-4" />
              <h2 className="text-2xl font-bold text-[#0C2E73]">Mission Strategies</h2>
              <div className="gold-hairline-left my-4 max-w-[120px]" />
              <p className="text-sm text-[#334155] mb-6">
                Apostolic and evangelistic deployment across the seven mountains of influence:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MISSION_STRATEGIES.map((ms, idx) => (
                  <div
                    key={ms}
                    className="rounded-xl px-4 py-3 bg-[#EEF2F9]/50 border border-[#1244A6]/14 flex items-center gap-3 text-sm font-semibold text-[#0C2E73]"
                  >
                    <span className="text-xs font-semibold text-[#0C2E73] tabular-nums">0{idx + 1}</span>
                    <span>{ms}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly & Monthly Programmes */}
      <section id="weekly" className="py-20 md:py-28 royal-double-bg text-white border-y border-[#F5C518]/35 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Regular Schedule"
              title="Weekly & Monthly Programmes"
              subtitle="Presented strictly as documented. Meeting times are announced officially by each local assembly or secretariat."
              theme="dark"
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WEEKLY_PROGRAMMES.map((wp) => (
              <div key={wp.day} className="glass-card-dark rounded-2xl p-6">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
                  {wp.day}
                </p>
                <div className="gold-hairline-left my-3 max-w-[80px]" />
                <p className="text-[15px] font-semibold text-white leading-snug">{wp.title}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 glass-panel-dark rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-white">
                Monthly Gathering · {MONTHLY_PROGRAMME.schedule}
              </p>
              <h3 className="mt-1 text-xl font-bold text-white">{MONTHLY_PROGRAMME.title}</h3>
            </div>
            <p className="text-xs text-white/80">Specific times announced officially</p>
          </div>
        </div>
      </section>

      {/* Interactive 12-Month Annual Programmes Calendar */}
      <section id="annual" className="py-20 md:py-28 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Interactive Calendar"
              title="Annual Programmes (January – December)"
              subtitle="Select any month to inspect its documented ministry programme. Exact dates and venues are published officially before each event."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {ANNUAL_PROGRAMMES.map((ap, idx) => (
              <button
                key={ap.month}
                type="button"
                onClick={() => setSelectedMonth(idx)}
                className={`rounded-xl px-4 py-3 text-xs font-semibold tracking-[0.06em] uppercase transition-all ${
                  selectedMonth === idx
                    ? 'bg-[#0C2E73] text-white shadow-md border border-[#F5C518]/75'
                    : 'bg-[#EEF2F9]/50 text-[#0C2E73] border border-[#1244A6]/14 hover:bg-[#EEF2F9]'
                }`}
              >
                {ap.month}
              </button>
            ))}
          </div>

          <div className="mt-6 glass-panel-light rounded-3xl p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#0C2E73]">
              {ANNUAL_PROGRAMMES[selectedMonth].month} · Annual Programme
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0C2E73]">
              {ANNUAL_PROGRAMMES[selectedMonth].programme}
            </h3>
            <div className="gold-hairline-left my-4 max-w-[140px]" />
            <p className="text-[15px] text-[#334155] max-w-2xl">
              {ANNUAL_PROGRAMMES[selectedMonth].focus}
            </p>
            <p className="mt-4 text-xs text-[#4B5563]">
              Official dates, times, and locations are communicated prior to commencement.
            </p>
          </div>
        </div>
      </section>

      {/* All 20 Service Units Accordion */}
      <section id="service-units" className="py-20 md:py-28 bg-[#EEF2F9]/50 scroll-mt-28">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Workforce Departments"
              title="Twenty Official Service Units"
              subtitle="Expand any unit to view its complete documented duties and qualifications."
            />
          </Reveal>

          <div className="mt-12 space-y-3">
            {SERVICE_UNITS.map((unit) => {
              const isOpen = openUnit === unit.number;
              return (
                <div
                  key={unit.number}
                  className="rounded-2xl overflow-hidden bg-white/90 border border-[#1244A6]/14 shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenUnit(isOpen ? null : unit.number)}
                    aria-expanded={isOpen}
                    className={`w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left transition-colors ${
                      isOpen ? 'bg-[#0C2E73] text-white' : 'hover:bg-[#EEF2F9]/50 text-[#0C2E73]'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`text-xs font-bold tabular-nums shrink-0 ${
                          isOpen ? 'text-white' : 'text-[#0C2E73]'
                        }`}
                      >
                        {String(unit.number).padStart(2, '0')}
                      </span>
                      <span className="text-sm sm:text-base font-semibold">{unit.name}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : 'text-[#4B5563]'
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-7 border-t border-[#1244A6]/14">
                          <div>
                            <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#0C2E73] mb-3">
                              Duties
                            </h4>
                            <ul className="space-y-2 text-sm text-[#0C2E73]/85">
                              {unit.duties.map((d) => (
                                <li key={d} className="flex items-start gap-2.5">
                                  <span className="text-[#0C2E73] font-bold">·</span>
                                  <span>{d}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#0C2E73] mb-3">
                              Qualifications
                            </h4>
                            <ul className="space-y-2 text-sm text-[#0C2E73]/85">
                              {unit.qualifications.map((q) => (
                                <li key={q} className="flex items-start gap-2.5">
                                  <span className="text-[#0C2E73] font-bold">·</span>
                                  <span>{q}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Church Planting (IST Structure) — Bold Royal Blue */}
      <section
        id="church-planting"
        className="py-16 md:py-26 blue-double-bg text-white border-y-2 border-[#F5C518]/50 scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Global Expansion Model"
              title="Church Planting & IST Progression"
              subtitle="Documented Intercessory and Soul Winning Teams (IST) growth structure from local team to global headquarters."
              theme="dark"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {CHURCH_PLANTING_RULES.map((rule, idx) => (
              <div key={idx} className="glass-card-dark rounded-2xl p-6 flex gap-4">
                <Users className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <p className="text-sm font-light leading-relaxed text-white/95">{rule}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CHURCH_PLANTING_HIERARCHY.map((step, idx) => (
              <div key={step.level} className="glass-card-dark rounded-2xl p-6">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white tabular-nums">
                  Stage 0{idx + 1} · {step.ratio}
                </p>
                <div className="gold-hairline-left my-3 max-w-[100px]" />
                <p className="text-base font-bold text-white">{step.level}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Ecclesia Matters */}
      <section id="ordinances" className="py-20 md:py-28 bg-white scroll-mt-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Ministry Policies"
              title="Ordinances, Delegations & Pastoral Matters"
              subtitle="Preserved verbatim from the official Ecclesia policies."
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
            {ECCLESIA_MATTERS.map((matter) => (
              <article key={matter.title} className="glass-card-light rounded-2xl p-7 sm:p-8">
                <h3 className="text-xl font-bold text-[#0C2E73]">{matter.title}</h3>
                <div className="gold-hairline-left my-4 max-w-[100px]" />
                <ul className="space-y-3 text-sm leading-relaxed text-[#334155]">
                  {matter.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-[#0C2E73] font-bold">·</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
