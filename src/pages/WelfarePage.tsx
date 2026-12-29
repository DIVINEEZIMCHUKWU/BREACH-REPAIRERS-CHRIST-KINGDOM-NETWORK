import { Link } from 'react-router-dom';
import { ArrowRight, HandHeart, Heart } from 'lucide-react';
import { PAGE_HERO_IMAGES } from '../config/assets';
import { WELFARE_PROGRAMMES } from '../data/ministryData';
import { PageHero, Reveal, SectionHeading } from '../components/ui/MotionPrimitives';

export function WelfarePage() {
  return (
    <div className="bg-white">
      <PageHero
        kicker="Welfare Bloc · CK Foundation International"
        title="Compassion in Action Across Every Generation"
        subtitle="Organizing a network of God’s Kingdom-oriented givers of Time, Talent, and Treasures willing to feed the hungry, clothe the naked, shelter the homeless, give voice to the voiceless, and bring hope to the hopeless."
        imageUrl={PAGE_HERO_IMAGES.welfare}
        imageAlt="CK Foundation International Welfare Bloc"
      />

      {/* Humanitarian Mandate Strip — Bold Royal Blue */}
      <section className="py-12 sm:py-16 blue-double-bg text-white border-b-2 border-[#F5C518]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5 text-center">
          {[
            'Feed the Hungry',
            'Clothe the Naked',
            'Shelter the Homeless',
            'Voice to the Voiceless',
            'Hope to the Hopeless',
          ].map((item) => (
            <div key={item} className="glass-card-dark rounded-2xl px-4 py-5 sm:py-6">
              <p className="text-xs sm:text-sm font-semibold text-white">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Age-Group & Project Programmes — Clean Typographic Cards (No Unaligned Images) */}
      <section className="py-20 md:py-26 ash-surface-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="CKF Int'l"
              title="Welfare Programmes & Generational Care"
              subtitle="Holistic interventions structured to serve children, teenagers, adults, senior citizens, and vulnerable communities."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {WELFARE_PROGRAMMES.map((prog, idx) => (
              <Reveal
                key={prog.id}
                delay={idx * 0.06}
                className={idx === WELFARE_PROGRAMMES.length - 1 ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <article
                  className={`glass-card-light rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between gap-4 border-t-4 ${
                    idx % 2 === 1 ? 'border-t-[#1244A6]' : 'border-t-[#1244A6]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-semibold tracking-[0.2em] uppercase ${
                          idx % 2 === 1 ? 'text-[#5B2CA0]' : 'text-[#0C2E73]'
                        }`}
                      >
                        {prog.ageGroup}
                      </span>
                      <span className="font-display text-sm font-bold text-[#0C2E73] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#0C2E73]">
                      {prog.name}
                    </h3>
                    <div className="gold-hairline-left my-4 max-w-[100px]" />
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                      {prog.summary}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mercy Outreach Highlight */}
      <section className="py-20 md:py-24 royal-double-bg text-white border-t border-white/20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="glass-panel-dark rounded-3xl p-7 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-white">
                <HandHeart className="w-4 h-4" />
                <span>Every Monday</span>
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white">
                Mercy Outreach
              </h2>
              <p className="mt-3 text-[15px] font-light leading-relaxed text-white/90">
                As documented on the official BRCKN weekly schedule, Mondays are dedicated to Mercy Outreach—extending practical Christian compassion to communities in need.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/contact#give-partner" className="glass-btn-gold rounded-full px-6 py-3 text-xs uppercase tracking-[0.06em]">
                <Heart className="w-3.5 h-3.5" />
                Partner With Welfare
              </Link>
              <Link to="/contact" className="glass-btn rounded-full px-6 py-3 text-xs uppercase tracking-[0.06em]">
                Contact Us
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
