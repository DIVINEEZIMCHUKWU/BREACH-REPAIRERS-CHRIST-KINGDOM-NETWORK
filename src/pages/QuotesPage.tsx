import { useState } from 'react';
import { Expand } from 'lucide-react';
import { PAGE_HERO_IMAGES, QUOTE_IMAGES } from '../config/assets';
import { PageHero } from '../components/ui/MotionPrimitives';
import { SmartImage } from '../components/ui/SmartImage';
import { LightboxModal } from '../components/ui/LightboxModal';

export function QuotesPage() {
  const [visibleCount, setVisibleCount] = useState(QUOTE_IMAGES.length);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const displayed = QUOTE_IMAGES.slice(0, visibleCount);

  return (
    <div className="bg-white">
      <PageHero
        kicker="Inspirational Collection"
        title="Official BRCKN Quotes Archive"
        subtitle="Complete visual collection of all supplied inspirational quote images, preserved exactly as delivered. Hover or tap any quote for a full glass preview."
        imageUrl={PAGE_HERO_IMAGES.quotes}
        imageAlt="BRCKN Quotes Collection"
      />

      <section className="py-12 md:py-24 blue-double-bg text-white border-y-2 border-[#F5C518]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/15">
            <p className="text-sm text-white/90">
              Showing <span className="font-semibold text-white">{displayed.length}</span> of{' '}
              <span className="font-semibold text-white">{QUOTE_IMAGES.length}</span> quote images
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setVisibleCount(24)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors min-h-[40px] ${
                  visibleCount === 24
                    ? 'bg-[#F5C518] text-[#0C2E73]'
                    : 'glass-btn text-white'
                }`}
              >
                First 24
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(QUOTE_IMAGES.length)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors min-h-[40px] ${
                  visibleCount === QUOTE_IMAGES.length
                    ? 'bg-[#F5C518] text-[#0C2E73]'
                    : 'glass-btn text-white'
                }`}
              >
                Show All {QUOTE_IMAGES.length}
              </button>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {displayed.map((quote, idx) => (
              <button
                key={quote.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group glass-card-dark rounded-2xl p-2 sm:p-2.5 text-left"
                aria-label="Preview inspirational quote full screen"
              >
                <div className="relative rounded-xl overflow-hidden">
                  <SmartImage
                    src={quote.url}
                    alt={quote.alt}
                    aspectClassName="aspect-square"
                    imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0C2E73]/0 group-hover:bg-[#0C2E73]/40 group-hover:backdrop-blur-[3px] transition-all duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 w-12 h-12 rounded-full bg-white/18 backdrop-blur-xl border border-white/80 flex items-center justify-center shadow-xl">
                      <Expand className="w-5 h-5 text-white" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {visibleCount < QUOTE_IMAGES.length && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount(QUOTE_IMAGES.length)}
                className="glass-btn-gold rounded-full px-8 py-3 text-xs uppercase tracking-[0.06em]"
              >
                Load All {QUOTE_IMAGES.length} Quotes
              </button>
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        items={QUOTE_IMAGES.map((q) => ({
          url: q.url,
          title: 'BRCKN Inspirational Quote',
          subtitle: 'Official Quote Archive',
        }))}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(i) => setLightboxIdx(i)}
        enableZoom
      />
    </div>
  );
}
