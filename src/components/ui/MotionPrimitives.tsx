import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { BRCKN_LOGO_URL } from '../../config/assets';
import { SmartImage } from './SmartImage';

export const EASE_PREMIUM: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: EASE_PREMIUM }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function LogoMark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dim =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'lg'
        ? 'w-16 h-16'
        : 'w-10 h-10';

  return (
    <div
      className={`${dim} relative rounded-full overflow-hidden shrink-0 border border-[#F5C518]/85 shadow-[0_4px_16px_rgba(12,46,115,0.4)] bg-[#0C2E73]`}
    >
      <img
        src={BRCKN_LOGO_URL}
        alt="BRCKN Official Logo"
        className="w-full h-full object-cover scale-[1.18]"
      />
    </div>
  );
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}) {
  const isDark = theme === 'dark';
  const alignCls =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignCls}`}>
      {kicker && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase mb-3 ${
            isDark ? 'text-white/95' : 'text-[#1244A6]'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isDark ? 'bg-[#FFD84D]' : 'bg-[#5B2CA0]'
            }`}
            aria-hidden="true"
          />
          {kicker}
        </span>
      )}
      <h2
        className={`font-display text-[clamp(1.7rem,3.6vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.015em] ${
          isDark ? 'text-white' : 'text-[#0C2E73]'
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-[3px] w-20 rounded-full ${
          isDark ? 'bg-[#FFD84D]' : 'bg-[#1244A6]'
        } ${align === 'center' ? 'mx-auto w-24' : ''}`}
      />
      {subtitle && (
        <p
          className={`mt-4 sm:mt-5 text-[14px] sm:text-[15px] md:text-base leading-relaxed font-normal max-w-2xl ${
            isDark ? 'text-white/92' : 'text-[#1244A6]/88'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/**
 * PageHero with bright, vibrant visible background photography
 * and refined luminous royal blue translucent scrims.
 */
export function PageHero({
  kicker,
  title,
  subtitle,
  imageUrl,
  imageAlt,
  children,
}: {
  kicker: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative min-h-[48vh] sm:min-h-[54vh] md:min-h-[60vh] flex items-end pt-24 pb-9 sm:pt-28 sm:pb-12 md:pb-16 overflow-hidden bg-[#103F9A]">
      <div className="absolute inset-0">
        <SmartImage
          src={imageUrl}
          alt={imageAlt}
          loading="eager"
          className="w-full h-full"
          imgClassName="w-full h-full object-cover object-center brightness-[1.12] contrast-[1.04]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0C2E73]/58 via-[#1244A6]/24 to-[#0C2E73]/10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0C2E73]/62 via-transparent to-[#0C2E73]/20"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          className="glass-panel-dark rounded-2xl p-5 sm:p-8 lg:p-11 max-w-3xl"
        >
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-white/90 mb-2.5 sm:mb-3">
            {kicker}
          </p>
          <h1 className="font-display text-[clamp(1.65rem,4.4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.015em] text-white drop-shadow-sm">
            {title}
          </h1>
          <div className="gold-hairline-left mt-4 mb-4 sm:mt-5 sm:mb-5 max-w-xs" />
          <p className="text-[13.5px] sm:text-[15px] md:text-base font-light leading-relaxed text-white/95 max-w-2xl">
            {subtitle}
          </p>
          {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
