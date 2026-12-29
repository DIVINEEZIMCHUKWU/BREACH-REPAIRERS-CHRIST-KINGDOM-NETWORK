import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Facebook, Lock, ShieldCheck, User } from 'lucide-react';
import { PAGE_HERO_IMAGES, WILLIAM_OPARA_SOCIALS } from '../config/assets';
import { InstagramIcon, TikTokIcon, XSocialIcon } from '../components/ui/SocialIcons';
import {
  COMMUNITY_TIERS,
  COMPLIANCE_STANDARDS,
  GOVERNANCE_OFFICES,
  GOVERNING_PRINCIPLES,
  MINISTERIAL_COUNCIL,
  OPERATIONAL_WORKFORCE,
  TERRITORIAL_LEVELS,
} from '../data/ministryData';
import { PageHero, Reveal, SectionHeading } from '../components/ui/MotionPrimitives';

const ORG_LAYERS = [
  {
    id: 'mandate',
    title: 'God / Foundational Mandate',
    detail: 'Supreme scriptural authority and the divine commission governing all ministry expressions.',
  },
  {
    id: 'exec',
    title: 'Vision Bearer / President → Vice President',
    detail: 'Apostolic & prophetic oversight paired with executive stewardship (CEO & DCEO).',
  },
  {
    id: 'boards',
    title: 'Board of Trustees → Advisory Board',
    detail: 'Custodial, fiduciary, legal oversight (BoT) and professional strategic counsel (AB).',
  },
  {
    id: 'support',
    title: 'Legal & Compliance | Audit & Finance | Security & Protocol | Technical Systems | Medical / Welfare',
    detail: 'Institutional governance and operational assurance departments.',
  },
  {
    id: 'council',
    title: 'Ministerial Council (MICAD · MICAU · MICIN · MICMI · MICED · MICWE · MICME)',
    detail: 'Departmental executives holding defined spiritual and administrative portfolios.',
  },
  {
    id: 'territorial',
    title: 'Territorial Coordination (GC → CC → NC → RC → PC → ZC → AC → BC)',
    detail: 'Scalable global-to-branch coordination hierarchy for consistent governance.',
  },
  {
    id: 'branches',
    title: 'Satellite Centers / Branches',
    detail: 'Local expressions operating under unified doctrine and administrative order.',
  },
  {
    id: 'workforce',
    title: 'Heads of Units → Missionaries → Intercessors → Workers',
    detail: 'Frontline ministry execution across twenty specialized units and mission fields.',
  },
  {
    id: 'community',
    title: 'Disciples → Members → Friends',
    detail: 'Spiritual formation, active participation, and Kingdom partnership community.',
  },
];

export function LeadershipPage() {
  const [expandedLayer, setExpandedLayer] = useState<string>('exec');

  return (
    <div className="bg-white">
      <PageHero
        kicker="Governance & Structure"
        title="Institutional Leadership & Organisational Order"
        subtitle="BRCKN operates an accountable apostolic-evangelistic governance model designed for NGO, CAC, and global institutional credibility."
        imageUrl={PAGE_HERO_IMAGES.leadership}
        imageAlt="BRCKN leadership and governance"
      />

      {/* Interactive Organisational Chart */}
      <section className="py-20 md:py-28 ash-surface-grid">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Interactive Chart"
              title="Organisational Hierarchy"
              subtitle="Select any tier below to inspect its institutional role and mandate."
              align="center"
            />
          </Reveal>

          <div className="mt-12 space-y-3">
            {ORG_LAYERS.map((layer, idx) => {
              const isOpen = expandedLayer === layer.id;
              return (
                <div key={layer.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setExpandedLayer(isOpen ? '' : layer.id)}
                    aria-expanded={isOpen}
                    className={`w-full text-left rounded-2xl px-5 sm:px-6 py-4 border transition-all flex items-center justify-between gap-4 ${
                      isOpen
                        ? 'bg-[#0C2E73] text-white border-white shadow-[0_14px_32px_rgba(18,68,166,0.28)]'
                        : 'glass-card-light text-[#0C2E73]'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`text-xs font-semibold tabular-nums shrink-0 ${
                          isOpen ? 'text-white' : 'text-[#0C2E73]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm sm:text-[15px] font-semibold leading-snug">
                        {layer.title}
                      </span>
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
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 py-4 bg-[#EEF2F9]/50 rounded-b-2xl mx-2 border-x border-b border-[#1244A6]/14 text-sm text-[#0C2E73]">
                          {layer.detail}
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

      {/* Governance Offices — Bold Royal Blue */}
      <section className="py-16 md:py-26 blue-double-bg text-white border-y-2 border-[#F5C518]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Executive & Oversight"
              title="Governance Offices"
              subtitle="Leadership biographies and official portraits will be published as confirmed by the ministry secretariat."
              theme="dark"
            />
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {GOVERNANCE_OFFICES.map((office, idx) => (
              <Reveal key={office.id} delay={idx * 0.07}>
                <article className="glass-card-dark rounded-2xl p-6 sm:p-8 h-full flex flex-col gap-5">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                      <User className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white">
                        Office 0{office.order}
                      </p>
                      <h3 className="mt-1 text-lg sm:text-xl font-bold text-white leading-snug">
                        {office.title}
                      </h3>
                      <p className="mt-1 text-xs text-white/80">
                        {office.id === 'vision-bearer'
                          ? 'Revivalist William Opara · Official portrait awaiting submission'
                          : 'Name & portrait — Awaiting official publication'}
                      </p>
                    </div>
                  </div>
                  <div className="gold-hairline-left max-w-[140px]" />
                  {(office.ecclesiasticalAuthority || office.corporateAuthority || office.role) && (
                    <div className="space-y-1 text-xs text-white">
                      {office.ecclesiasticalAuthority && (
                        <p>
                          <span className="text-white/80">Ecclesiastical Authority:</span>{' '}
                          {office.ecclesiasticalAuthority}
                        </p>
                      )}
                      {office.corporateAuthority && (
                        <p>
                          <span className="text-white/80">Corporate Authority:</span>{' '}
                          {office.corporateAuthority}
                        </p>
                      )}
                      {office.role && (
                        <p>
                          <span className="text-white/80">Role:</span> {office.role}
                        </p>
                      )}
                    </div>
                  )}
                  <p className="text-sm font-light leading-relaxed text-white/90">
                    {office.description}
                  </p>
                  {office.id === 'vision-bearer' && (
                    <div className="pt-4 mt-auto border-t-2 border-[#F5C518]/50">
                      <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white mb-3">
                        Official Social Channels · Revivalist William Opara
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={WILLIAM_OPARA_SOCIALS.x}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Revivalist William Opara on X"
                          className="glass-btn rounded-xl px-3.5 py-2 text-xs font-medium"
                        >
                          <XSocialIcon className="w-3.5 h-3.5 text-white" />
                          <span>X</span>
                        </a>
                        <a
                          href={WILLIAM_OPARA_SOCIALS.tiktok}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Revivalist William Opara on TikTok"
                          className="glass-btn rounded-xl px-3.5 py-2 text-xs font-medium"
                        >
                          <TikTokIcon className="w-3.5 h-3.5 text-white" />
                          <span>TikTok</span>
                        </a>
                        <a
                          href={WILLIAM_OPARA_SOCIALS.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Revivalist William Opara on Instagram"
                          className="glass-btn rounded-xl px-3.5 py-2 text-xs font-medium"
                        >
                          <InstagramIcon className="w-3.5 h-3.5 text-white" />
                          <span>Instagram</span>
                        </a>
                        <a
                          href={WILLIAM_OPARA_SOCIALS.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Revivalist William Opara on Facebook"
                          className="glass-btn rounded-xl px-3.5 py-2 text-xs font-medium"
                        >
                          <Facebook className="w-3.5 h-3.5 text-white" />
                          <span>Facebook</span>
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ministerial & Administrative Council */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Departmental Executives"
              title="Ministerial & Administrative Council"
              subtitle="Ministers function as both spiritual stewards and departmental executives, operating within defined mandates and reporting accountability."
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {MINISTERIAL_COUNCIL.map((item, idx) => (
              <Reveal key={item.code} delay={idx * 0.05}>
                <div className="glass-card-light rounded-2xl p-6 h-full">
                  <p className="text-sm font-bold tracking-[0.14em] text-[#5B2CA0]">
                    {item.code}
                  </p>
                  <h3 className="mt-2 text-base font-bold text-[#0C2E73] leading-snug">
                    {item.title}
                  </h3>
                  <div className="gold-hairline-left my-3 max-w-[80px]" />
                  <p className="text-sm text-[#334155]">{item.mandate}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Territorial Structure */}
      <section className="py-20 md:py-28 bg-[#EEF2F9]/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Scalable Expansion"
              title="Territorial & Operational Structure"
              subtitle="Applied uniformly to Satellite Center Leaders, Missionaries, Intercessory Leads, Unit Heads, and Workers to ensure administrative order and doctrinal consistency."
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TERRITORIAL_LEVELS.map((lvl, idx) => (
              <div key={lvl.code} className="glass-card-light rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#0C2E73] tracking-[0.1em]">
                    {lvl.code}
                  </span>
                  <span className="text-xs font-semibold text-[#0C2E73] tabular-nums">
                    Level 0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[#0C2E73]">{lvl.title}</h3>
                <p className="mt-1.5 text-sm text-[#4B5563]">{lvl.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workforce & Community Relations */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <SectionHeading kicker="Execution" title="Operational Units & Workforce" />
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {OPERATIONAL_WORKFORCE.map((w) => (
                <div key={w.role} className="glass-card-light rounded-2xl p-6">
                  <h3 className="text-base font-bold text-[#0C2E73]">{w.role}</h3>
                  <div className="gold-hairline-left my-3 max-w-[70px]" />
                  <p className="text-sm text-[#334155] leading-relaxed">{w.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <SectionHeading kicker="Relations" title="Discipleship & Community" />
            <div className="mt-8 space-y-4">
              {COMMUNITY_TIERS.map((tier) => (
                <div key={tier.label} className="glass-card-light rounded-2xl p-6">
                  <h3 className="text-base font-bold text-[#0C2E73]">{tier.label}</h3>
                  <p className="mt-1 text-sm text-[#0C2E73]/80">{tier.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compliance & Governing Principles */}
      <section className="py-20 md:py-28 royal-double-bg text-white border-y border-[#F5C518]/35">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="glass-panel-dark rounded-3xl p-7 sm:p-10">
            <ShieldCheck className="w-6 h-6 text-white mb-4" />
            <h2 className="text-2xl font-bold text-white">NGO / CAC / International Compliance</h2>
            <div className="gold-hairline-left my-5 max-w-[140px]" />
            <ul className="space-y-3 text-sm text-white/90">
              {COMPLIANCE_STANDARDS.map((std) => (
                <li key={std} className="flex items-start gap-3">
                  <span className="text-white font-bold">·</span>
                  <span>{std}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel-dark rounded-3xl p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <h2 className="text-2xl font-bold text-white">Governing Principles</h2>
              <div className="gold-hairline-left my-5 max-w-[140px]" />
              <ul className="space-y-3 text-sm text-white/90">
                {GOVERNING_PRINCIPLES.map((pr) => (
                  <li key={pr} className="flex items-start gap-3">
                    <span className="text-white font-bold">·</span>
                    <span>{pr}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl p-5 bg-white/10 border border-white/25 flex items-start gap-3">
              <Lock className="w-5 h-5 text-white shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">Operational Manual Governance</p>
                <p className="text-xs text-white/85 mt-0.5 leading-relaxed">
                  Internal staff appointments, audits, retirement, handover, and guest-invitation policies are administered under the official BRCKN Operational Manual and reviewed every 10 years from 27th October 2017.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
