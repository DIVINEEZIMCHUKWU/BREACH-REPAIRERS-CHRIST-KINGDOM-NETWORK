import { useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS, PAGE_HERO_IMAGES, QUOTE_IMAGES } from '../config/assets';
import { PageHero, Reveal } from '../components/ui/MotionPrimitives';
import { SmartImage } from '../components/ui/SmartImage';
import { LightboxModal } from '../components/ui/LightboxModal';

const CHURCH_CATEGORIES = [
  'All',
  'Church Gatherings',
  'Worship',
  'Conferences',
  'Prayer Meetings',
  'Outreach',
  'Ministry Activities',
] as const;

export function GalleryPage() {
  const [viewMode, setViewMode] = useState<'church' | 'quotes'>('church');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredChurch =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  const activeLightboxItems =
    viewMode === 'church'
      ? filteredChurch.map((f) => ({
          url: f.url,
          title: f.title,
          subtitle: f.category,
        }))
      : QUOTE_IMAGES.map((q) => ({
          url: q.url,
          title: 'BRCKN Inspirational Quote',
          subtitle: 'Official Quote Archive',
        }));

  return (
    <div className="bg-white">
      <PageHero
        kicker="Church Gallery"
        title="Complete Ministry Photo & Image Archive"
        subtitle={`Featuring all ${GALLERY_ITEMS.length} church photos—plus direct access to all ${QUOTE_IMAGES.length} inspirational quote images.`}
        imageUrl={PAGE_HERO_IMAGES.gallery}
        imageAlt="BRCKN Church Gallery"
      />

      <section className="py-14 md:py-22 ash-surface-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Primary View Switcher */}
          <div className="flex flex-wrap items-center gap-3 pb-6 border-b border-[#1244A6]/14">
            <button
              type="button"
              onClick={() => {
                setViewMode('church');
                setLightboxIdx(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all min-h-[42px] ${
                viewMode === 'church'
                  ? 'bg-[#0C2E73] text-white shadow-md border border-[#F5C518]/75'
                  : 'bg-white text-[#0C2E73] border border-[#1244A6]/18 hover:bg-[#EEF2F9]'
              }`}
            >
              Church Photos ({GALLERY_ITEMS.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('quotes');
                setLightboxIdx(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all min-h-[42px] ${
                viewMode === 'quotes'
                  ? 'bg-[#0C2E73] text-white shadow-md border border-[#F5C518]/75'
                  : 'bg-white text-[#0C2E73] border border-[#1244A6]/18 hover:bg-[#EEF2F9]'
              }`}
            >
              All Quote Images ({QUOTE_IMAGES.length})
            </button>
          </div>

          {viewMode === 'church' ? (
            <>
              <div className="flex flex-wrap gap-2 py-6">
                {CHURCH_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setLightboxIdx(null);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap min-h-[38px] ${
                      activeCategory === cat
                        ? 'bg-[#0C2E73] text-white shadow-sm border border-white/40'
                        : 'bg-white text-[#0C2E73] border border-[#1244A6]/14 hover:bg-[#EEF2F9]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {filteredChurch.map((item, idx) => (
                  <Reveal key={item.id} delay={(idx % 3) * 0.05}>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="group glass-card-light rounded-2xl overflow-hidden w-full h-full text-left flex flex-col"
                    >
                      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#0C2E73]">
                        <SmartImage
                          src={item.url}
                          alt={item.alt}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[#0C2E73]/0 group-hover:bg-[#0C2E73]/38 group-hover:backdrop-blur-[3px] transition-all duration-300 flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 w-12 h-12 rounded-full bg-white/18 backdrop-blur-xl border border-white/80 flex items-center justify-center shadow-xl">
                            <Expand className="w-5 h-5 text-white" />
                          </span>
                        </div>
                      </div>
                      <div className="p-5 flex-1">
                        <p className="text-xs font-medium text-[#4B5563]">{item.category}</p>
                        <h3 className="mt-1 text-base font-semibold text-[#0C2E73]">
                          {item.title}
                        </h3>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {QUOTE_IMAGES.map((quote, idx) => (
                <button
                  key={quote.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group glass-card-light rounded-2xl p-2 text-left"
                  aria-label="Preview inspirational quote full screen"
                >
                  <div className="relative rounded-xl overflow-hidden aspect-square">
                    <SmartImage
                      src={quote.url}
                      alt={quote.alt}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0C2E73]/0 group-hover:bg-[#0C2E73]/38 group-hover:backdrop-blur-[3px] transition-all duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 w-11 h-11 rounded-full bg-white/18 backdrop-blur-xl border border-white/80 flex items-center justify-center shadow-xl">
                        <Expand className="w-4 h-4 text-white" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        items={activeLightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(i) => setLightboxIdx(i)}
        enableZoom
      />
    </div>
  );
}
