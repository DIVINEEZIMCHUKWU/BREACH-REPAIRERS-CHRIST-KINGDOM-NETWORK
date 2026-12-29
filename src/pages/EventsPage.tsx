import { useState } from 'react';
import { Calendar, Expand, ImagePlus } from 'lucide-react';
import { PAGE_HERO_IMAGES } from '../config/assets';
import {
  ANNUAL_PROGRAMMES,
  MONTHLY_PROGRAMME,
  WEEKLY_PROGRAMMES,
} from '../data/ministryData';
import { useAuth } from '../context/AuthContext';
import { PageHero, Reveal, SectionHeading } from '../components/ui/MotionPrimitives';
import { SmartImage } from '../components/ui/SmartImage';
import { LightboxModal } from '../components/ui/LightboxModal';

export function EventsPage() {
  const { eventFlyers } = useAuth();
  const [flyerLightboxIdx, setFlyerLightboxIdx] = useState<number | null>(null);

  return (
    <div className="bg-white">
      <PageHero
        kicker="Events & Gatherings"
        title="Annual Programmes & Event Flyers"
        subtitle="Explore our twelve recurring annual programmes and upcoming official event flyers published by the ministry administration."
        imageUrl={PAGE_HERO_IMAGES.events}
        imageAlt="BRCKN Events and Annual Programmes"
      />

      {/* STATIC NON-CLICKABLE ANNUAL PROGRAMMES CARDS */}
      <section className="py-16 md:py-24 ash-surface-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Twelve-Month Cycle"
              title="Featured Annual Programmes"
              subtitle="These are the recurring annual programmes held every year across the BRCKN calendar."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ANNUAL_PROGRAMMES.map((ev, idx) => (
              <Reveal key={ev.month} delay={(idx % 3) * 0.05}>
                <article
                  className={`glass-card-light-static rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between border-t-4 ${
                    idx % 2 === 1 ? 'border-t-[#1244A6]' : 'border-t-[#1244A6]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-bold tracking-[0.2em] uppercase ${
                          idx % 2 === 1 ? 'text-[#5B2CA0]' : 'text-[#0C2E73]'
                        }`}
                      >
                        {ev.month}
                      </span>
                      <Calendar className="w-4 h-4 text-[#0C2E73]" />
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#0C2E73] leading-snug">
                      {ev.programme}
                    </h3>
                    <div className="gold-hairline-left my-4 max-w-[90px]" />
                    <p className="text-sm text-[#334155] leading-relaxed">{ev.focus}</p>
                  </div>
                  <p className="mt-6 pt-4 border-t border-[#1244A6]/14 text-xs font-medium text-[#4B5563]">
                    Occurs annually in {ev.month}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EVENT FLYERS SECTION */}
      <section
        id="event-flyers"
        className="py-16 md:py-24 bg-[#EEF2F9]/50 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Official Announcements"
              title="Event Flyers"
              subtitle="Upcoming event flyers and official gathering posters will appear here."
            />
          </Reveal>

          {eventFlyers.length === 0 ? (
            <div className="mt-10 glass-panel-light rounded-3xl p-10 sm:p-14 text-center max-w-3xl mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0C2E73] to-[#092256] text-white flex items-center justify-center mx-auto mb-4 border-2 border-[#F5C518]/65 shadow-md">
                <ImagePlus className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0C2E73]">
                Upcoming Event Flyers Will Appear Here
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-[#334155] leading-relaxed max-w-lg mx-auto">
                No event flyers have been posted yet. Official posters for upcoming BRCKN programmes and conferences will be displayed in this section as they are released.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {eventFlyers.map((fly, idx) => (
                <button
                  key={fly.id}
                  type="button"
                  onClick={() => setFlyerLightboxIdx(idx)}
                  className="group glass-card-light rounded-2xl overflow-hidden text-left flex flex-col"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0C2E73]">
                    <SmartImage
                      src={fly.imageUrl}
                      alt={fly.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0C2E73]/0 group-hover:bg-[#0C2E73]/40 group-hover:backdrop-blur-[3px] transition-all duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white flex items-center justify-center">
                        <Expand className="w-4 h-4 text-white" />
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0C2E73]">
                      {fly.month || 'Upcoming'} · Flyer
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#0C2E73]">{fly.title}</h3>
                    {fly.subtitle && (
                      <p className="mt-1 text-xs text-[#4B5563]">{fly.subtitle}</p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Weekly & Monthly Rhythm */}
      <section className="py-16 md:py-24 royal-double-bg text-white border-y border-[#F5C518]/35">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading
            kicker="Ongoing Fellowship"
            title="Weekly & Monthly Schedule"
            theme="dark"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WEEKLY_PROGRAMMES.map((w) => (
              <div key={w.day} className="glass-card-dark rounded-2xl p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                  {w.day}
                </p>
                <p className="mt-2 text-sm font-medium text-white">{w.title}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 glass-panel-dark rounded-2xl p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Monthly · {MONTHLY_PROGRAMME.schedule}
            </p>
            <p className="mt-1 text-lg font-bold text-white">{MONTHLY_PROGRAMME.title}</p>
          </div>
        </div>
      </section>

      <LightboxModal
        items={eventFlyers.map((f) => ({
          url: f.imageUrl,
          title: f.title,
          subtitle: `${f.month || 'Event'} · ${f.subtitle}`,
        }))}
        activeIndex={flyerLightboxIdx}
        onClose={() => setFlyerLightboxIdx(null)}
        onChangeIndex={(i) => setFlyerLightboxIdx(i)}
      />
    </div>
  );
}
