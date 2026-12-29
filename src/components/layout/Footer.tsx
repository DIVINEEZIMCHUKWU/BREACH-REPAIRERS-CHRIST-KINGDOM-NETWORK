import { Link } from 'react-router-dom';
import { Facebook, Youtube } from 'lucide-react';
import { SOCIAL_LINKS, WILLIAM_OPARA_SOCIALS } from '../../config/assets';
import { CONTACT_PLACEHOLDERS, MINISTRY_IDENTITY } from '../../data/ministryData';
import { LogoMark } from '../ui/MotionPrimitives';
import {
  InstagramIcon,
  TelegramIcon,
  TikTokIcon,
  XSocialIcon,
} from '../ui/SocialIcons';

export function Footer() {
  return (
    <footer className="relative royal-double-bg text-white overflow-hidden border-t-2 border-[#F5C518]/50">
      <div className="gold-hairline w-full" />
      <div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand + Official Church Socials */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-flex items-center gap-3.5 group">
                <LogoMark size="lg" />
                <div>
                  <p className="text-base font-bold tracking-[0.06em] text-white group-hover:text-white/80 transition-colors">
                    BRCKN
                  </p>
                  <p className="text-xs text-white/85 tracking-[0.08em]">
                    {MINISTRY_IDENTITY.domain}
                  </p>
                </div>
              </Link>
              <p className="text-sm font-normal leading-relaxed text-white/85 max-w-sm">
                Breach Repairers Christ Kingdom Network Inc. — {MINISTRY_IDENTITY.vision.toLowerCase()}. Incorporated with the Corporate Affairs Commission (Reg. No: {MINISTRY_IDENTITY.cacRegNumber}).
              </p>

              <div className="space-y-2.5 pt-1">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white">
                  BRCKN Official Channels
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="BRCKN on YouTube"
                    className="glass-btn rounded-full w-10 h-10 p-0 text-white hover:border-[#FFD84D]"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                  <a
                    href={SOCIAL_LINKS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="BRCKN on Telegram"
                    className="glass-btn rounded-full w-10 h-10 p-0 text-white hover:border-[#FFD84D]"
                  >
                    <TelegramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SOCIAL_LINKS.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="BRCKN on X"
                    className="glass-btn rounded-full w-10 h-10 p-0 text-white hover:border-[#FFD84D]"
                  >
                    <XSocialIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="BRCKN on Facebook"
                    className="glass-btn rounded-full w-10 h-10 p-0 text-white hover:border-[#FFD84D]"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white">
                  Revivalist William Opara
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={WILLIAM_OPARA_SOCIALS.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Revivalist William Opara on X"
                    className="glass-btn rounded-full w-10 h-10 p-0 text-white hover:border-[#FFD84D]"
                  >
                    <XSocialIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={WILLIAM_OPARA_SOCIALS.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Revivalist William Opara on TikTok"
                    className="glass-btn rounded-full w-10 h-10 p-0 text-white hover:border-[#FFD84D]"
                  >
                    <TikTokIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={WILLIAM_OPARA_SOCIALS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Revivalist William Opara on Instagram"
                    className="glass-btn rounded-full w-10 h-10 p-0 text-white hover:border-[#FFD84D]"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={WILLIAM_OPARA_SOCIALS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Revivalist William Opara on Facebook"
                    className="glass-btn rounded-full w-10 h-10 p-0 text-white hover:border-[#FFD84D]"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Main Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-white mb-4">
                Ministry
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About BRCKN', to: '/about' },
                  { label: 'Leadership', to: '/leadership' },
                  { label: 'Education (CkED)', to: '/education' },
                  { label: 'Welfare (CKF Int’l)', to: '/welfare' },
                  { label: 'Ecclesia', to: '/ecclesia' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-white/85 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-white mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Media Centre (CK-TV)', to: '/media' },
                  { label: 'Annual Events & Flyers', to: '/events' },
                  { label: 'Church Gallery', to: '/gallery' },
                  { label: 'Testimonies', to: '/testimonies' },
                  { label: 'Inspirational Quotes', to: '/quotes' },
                  { label: 'Become a Member', to: '/become-a-member' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-white/85 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Placeholders */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-white">
                Contact & Giving
              </h3>
              <div className="space-y-2.5 text-sm text-white/85">
                <p className="break-all">
                  <span className="text-white font-semibold">Email:</span>{' '}
                  <a
                    href={`mailto:${CONTACT_PLACEHOLDERS.email}`}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {CONTACT_PLACEHOLDERS.email}
                  </a>
                </p>
                <p>
                  <span className="text-white font-semibold">Phone / WhatsApp:</span>{' '}
                  <a
                    href={`tel:${CONTACT_PLACEHOLDERS.phone}`}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {CONTACT_PLACEHOLDERS.phoneDisplay}
                  </a>{' '}
                  <span className="text-xs text-white/75">
                    ({CONTACT_PLACEHOLDERS.phoneNote})
                  </span>
                </p>
                <p>
                  <span className="text-white font-semibold">Head Office:</span>{' '}
                  {CONTACT_PLACEHOLDERS.address}
                </p>
              </div>
              <div className="pt-2 flex flex-wrap gap-2.5">
                <Link to="/contact#give-partner" className="glass-btn-gold rounded-lg px-4 py-2.5 text-xs">
                  Give / Partner
                </Link>
                <Link to="/contact" className="glass-btn rounded-lg px-4 py-2.5 text-xs font-medium">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          <div className="gold-hairline my-10" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} Breach Repairers Christ Kingdom Network Inc. (BRCKN). All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                Terms and Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
