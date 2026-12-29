import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { EASE_PREMIUM } from './MotionPrimitives';

export interface LightboxEntry {
  url: string;
  title: string;
  subtitle?: string;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  enableZoom = false,
}: {
  items: LightboxEntry[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
  enableZoom?: boolean;
}) {
  const [zoomed, setZoomed] = useState(false);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[130] flex flex-col bg-[#0C2E73]/84 backdrop-blur-2xl"
          onClick={onClose}
        >
          {/* Glassmorphic top toolbar */}
          <div
            className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/20 bg-white/8 backdrop-blur-2xl shadow-[0_8px_32px_rgba(7,26,61,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{current.title}</p>
              {current.subtitle && (
                <p className="text-xs text-white/85 truncate">{current.subtitle}</p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {enableZoom && (
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="glass-btn rounded-lg px-3 py-2 text-xs font-medium min-h-[40px]"
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                >
                  {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  <span className="hidden sm:inline">{zoomed ? 'Reset' : 'Zoom'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="glass-btn rounded-lg p-2 min-h-[40px] min-w-[40px]"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Stage with frosted glass preview frame */}
          <div
            className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-auto"
            onClick={onClose}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex - 1 + items.length) % items.length);
                }}
                className="glass-btn fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 rounded-full w-11 h-11 p-0"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <motion.div
              key={current.url}
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.25, ease: EASE_PREMIUM }}
              className="relative max-w-full max-h-full p-2.5 sm:p-4 rounded-3xl bg-white/12 backdrop-blur-2xl border border-white/30 shadow-[0_32px_90px_rgba(7,26,61,0.65),inset_0_1px_0_rgba(255,255,255,0.4)] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={current.url}
                alt={current.title}
                referrerPolicy="no-referrer"
                onClick={() => enableZoom && setZoomed((z) => !z)}
                className={`rounded-2xl border border-[#FFD84D]/35 shadow-2xl transition-transform duration-300 ${
                  zoomed
                    ? 'scale-150 cursor-zoom-out max-w-none max-h-[78vh]'
                    : `max-h-[76vh] max-w-[86vw] object-contain ${enableZoom ? 'cursor-zoom-in' : ''}`
                }`}
              />
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex + 1) % items.length);
                }}
                className="glass-btn fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 rounded-full w-11 h-11 p-0"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
