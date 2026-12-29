import { useEffect, useRef, useState, type ComponentType } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  ChevronDown,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  Home,
  Images,
  Info,
  Menu,
  MessageSquareQuote,
  PhoneCall,
  Quote,
  UserPlus,
  Users,
  Video,
  X,
} from 'lucide-react';
import { LogoMark, EASE_PREMIUM } from '../ui/MotionPrimitives';

interface DropdownLink {
  label: string;
  to: string;
}

interface NavItem {
  label: string;
  to: string;
  Icon: ComponentType<{ className?: string }>;
  dropdown?: DropdownLink[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', to: '/', Icon: Home },
  {
    label: 'ABOUT BRCKN',
    to: '/about',
    Icon: Info,
    dropdown: [
      { label: 'Our Origin', to: '/about#origin' },
      { label: 'Vision & Mission', to: '/about#vision-mission' },
      { label: 'Our Faith', to: '/about#faith' },
      { label: 'Core Values', to: '/about#core-values' },
      { label: 'Our Logo', to: '/about#logo' },
      { label: 'Our Family Song', to: '/about#family-song' },
      { label: 'Legal Registration (CAC)', to: '/about#legal-registration' },
    ],
  },
  { label: 'LEADERSHIP', to: '/leadership', Icon: Users },
  { label: 'EDUCATION', to: '/education', Icon: GraduationCap },
  { label: 'WELFARE', to: '/welfare', Icon: HeartHandshake },
  {
    label: 'ECCLESIA',
    to: '/ecclesia',
    Icon: Building2,
    dropdown: [
      { label: 'Intercessory Teams', to: '/ecclesia#intercessory' },
      { label: 'Missions', to: '/ecclesia#missions' },
      { label: 'Weekly Programmes', to: '/ecclesia#weekly' },
      { label: 'Annual Programmes', to: '/ecclesia#annual' },
      { label: 'Service Units', to: '/ecclesia#service-units' },
      { label: 'Church Planting', to: '/ecclesia#church-planting' },
    ],
  },
  {
    label: 'MEDIA',
    to: '/media',
    Icon: Video,
    dropdown: [
      { label: 'CK-Library', to: '/media#library' },
      { label: 'CK-TV', to: '/media#tv' },
      { label: 'CK-Publication', to: '/media#publication' },
      { label: 'CK-Music', to: '/media#music' },
      { label: 'CK-Theatre', to: '/media#theatre' },
      { label: 'CK-Studios', to: '/media#studios' },
    ],
  },
  { label: 'EVENTS', to: '/events', Icon: Calendar },
  { label: 'GALLERY', to: '/gallery', Icon: Images },
  { label: 'TESTIMONIES', to: '/testimonies', Icon: MessageSquareQuote },
  { label: 'QUOTES', to: '/quotes', Icon: Quote },
  { label: 'CONTACT', to: '/contact', Icon: PhoneCall },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMobileGroup, setActiveMobileGroup] = useState<string | null>(null);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setActiveMobileGroup(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isRouteActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  const selectedGroupItem = activeMobileGroup
    ? NAV_ITEMS.find((i) => i.label === activeMobileGroup && i.dropdown)
    : undefined;

  /**
   * Portal the horizontal mobile dropdown navigation bar directly into document.body
   * right beneath the fixed header so links are ALWAYS visible and neatly arranged
   * horizontally across all mobile and tablet screens.
   */
  const mobileHorizontalMenu =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <>
                {/* Tap-outside translucent backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setMobileOpen(false)}
                  className="fixed inset-0 top-[54px] sm:top-[60px] z-[115] bg-[#0C2E73]/55 backdrop-blur-[3px] xl:hidden"
                  aria-hidden="true"
                />

                {/* Full-width horizontal navigation button panel */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mobile Navigation Menu"
                  className="fixed inset-x-0 top-[54px] sm:top-[60px] z-[120] xl:hidden max-h-[calc(100dvh-60px)] overflow-y-auto overscroll-contain bg-[#0E3A8F]/98 backdrop-blur-xl border-b-2 border-[#FFD84D]/80 shadow-[0_20px_48px_rgba(12,46,115,0.45)]"
                >
                  <div className="max-w-[1440px] mx-auto px-3 sm:px-5 py-3.5 space-y-3">
                    {/* Horizontal multi-column grid of all primary navigation button links */}
                    <nav
                      aria-label="Mobile Primary Navigation"
                      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2"
                    >
                      {NAV_ITEMS.map((item) => {
                        const active = isRouteActive(item.to);
                        const hasDropdown = Boolean(item.dropdown?.length);
                        const isGroupExpanded = activeMobileGroup === item.label;
                        const Icon = item.Icon;

                        if (!hasDropdown) {
                          return (
                            <Link
                              key={item.to}
                              to={item.to}
                              onClick={() => setMobileOpen(false)}
                              className={`flex items-center gap-2 px-2.5 py-2.5 rounded-xl text-[11px] font-semibold tracking-[0.03em] transition-all min-h-[44px] ${
                                active
                                  ? 'bg-[#FFD84D] text-[#0C2E73] border border-white/85 shadow-sm'
                                  : 'bg-[#174BB0] text-white border border-white/22 hover:bg-[#1D63D8] hover:border-[#FFD84D]/80'
                              }`}
                            >
                              <span
                                className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                                  active
                                    ? 'bg-[#0C2E73] text-white'
                                    : 'bg-[#0C2E73]/65 text-white'
                                }`}
                              >
                                <Icon className="w-3.5 h-3.5" />
                              </span>
                              <span className="truncate">{item.label}</span>
                            </Link>
                          );
                        }

                        return (
                          <div
                            key={item.to}
                            className={`flex items-stretch rounded-xl overflow-hidden transition-all min-h-[44px] ${
                              active || isGroupExpanded
                                ? 'bg-[#FFD84D] text-[#0C2E73] border border-white/85 shadow-sm'
                                : 'bg-[#174BB0] text-white border border-white/22'
                            }`}
                          >
                            <Link
                              to={item.to}
                              onClick={() => setMobileOpen(false)}
                              className="flex-1 flex items-center gap-2 px-2.5 py-2 text-[11px] font-semibold tracking-[0.03em] min-w-0 hover:brightness-105"
                            >
                              <span
                                className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                                  active || isGroupExpanded
                                    ? 'bg-[#0C2E73] text-white'
                                    : 'bg-[#0C2E73]/65 text-white'
                                }`}
                              >
                                <Icon className="w-3.5 h-3.5" />
                              </span>
                              <span className="truncate">
                                {item.label === 'ABOUT BRCKN' ? 'ABOUT' : item.label}
                              </span>
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                setActiveMobileGroup(isGroupExpanded ? null : item.label)
                              }
                              aria-expanded={isGroupExpanded}
                              aria-label={`Toggle ${item.label} sections`}
                              className={`px-2 flex items-center justify-center border-l shrink-0 ${
                                active || isGroupExpanded
                                  ? 'border-[#0C2E73]/20 hover:bg-[#0C2E73]/10'
                                  : 'border-white/20 hover:bg-[#1D63D8]'
                              }`}
                            >
                              <ChevronDown
                                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                  isGroupExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                          </div>
                        );
                      })}
                    </nav>

                    {/* Expandable horizontal chips row for ABOUT / ECCLESIA / MEDIA sections */}
                    <AnimatePresence initial={false}>
                      {selectedGroupItem?.dropdown && (
                        <motion.div
                          key={selectedGroupItem.label}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden"
                        >
                          <div className="rounded-xl bg-[#0C2E73]/85 border border-[#FFD84D]/45 p-2.5">
                            <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-white mb-2 px-1">
                              {selectedGroupItem.label} Sections
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {selectedGroupItem.dropdown.map((sub) => (
                                <Link
                                  key={sub.to}
                                  to={sub.to}
                                  onClick={() => setMobileOpen(false)}
                                  className="px-3 py-1.5 rounded-lg text-[11px] font-medium text-white bg-[#174BB0] border border-white/20 hover:bg-[#1D63D8] hover:border-[#FFD84D] transition-colors whitespace-nowrap"
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Horizontal Action Buttons Row (Gold + Royal Blue — zero purple!) */}
                    <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-white/20 pb-[max(0.25rem,env(safe-area-inset-bottom))]">
                      <Link
                        to="/become-a-member"
                        onClick={() => setMobileOpen(false)}
                        className="glass-btn-gold rounded-xl py-2.5 px-3 text-[11px] uppercase tracking-[0.05em] w-full min-h-[44px]"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Become a Member</span>
                      </Link>
                      <Link
                        to="/contact#give-partner"
                        onClick={() => setMobileOpen(false)}
                        className="glass-btn-royal rounded-xl py-2.5 px-3 text-[11px] font-semibold uppercase tracking-[0.05em] w-full min-h-[44px]"
                      >
                        <HandCoins className="w-3.5 h-3.5 text-white" />
                        <span>Give / Partner</span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav-scrolled py-2' : 'glass-nav py-2.5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
          {/* LEFT: Official BRCKN Logo & Name */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group focus-visible:rounded-lg"
          >
            <LogoMark size="sm" />
            <span className="text-[15px] font-bold tracking-[0.06em] text-white group-hover:text-white/80 transition-colors whitespace-nowrap">
              BRCKN
            </span>
          </Link>

          {/* CENTRE: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center justify-center gap-0.5 min-w-0"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.to);
              if (!item.dropdown) {
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={`relative px-2 py-2 text-[11px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors ${
                      active ? 'text-white font-semibold' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        className="absolute left-2 right-2 bottom-0.5 h-[2px] bg-[#F5C518]"
                      />
                    )}
                  </NavLink>
                );
              }

              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="flex items-center">
                    <Link
                      to={item.to}
                      className={`relative flex items-center gap-0.5 px-2 py-2 text-[11px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors ${
                        active ? 'text-white font-semibold' : 'text-white/85 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <motion.span
                          layoutId="activeNavUnderline"
                          className="absolute left-2 right-2 bottom-0.5 h-[2px] bg-[#F5C518]"
                        />
                      )}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      aria-expanded={isOpen}
                      aria-label={`Toggle ${item.label} menu`}
                      className="p-0.5 text-white/85 hover:text-white transition-colors shrink-0"
                    >
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: EASE_PREMIUM }}
                        className="absolute left-0 top-full pt-2 w-60 z-50"
                      >
                        <div className="glass-dropdown rounded-xl p-2">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.to}
                              to={sub.to}
                              className="block px-3.5 py-2.5 text-xs font-medium text-white/95 hover:text-[#0C2E73] hover:bg-white rounded-lg transition-colors whitespace-nowrap"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* RIGHT: Direct BECOME A MEMBER Button + Royal Blue Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/become-a-member"
              className="hidden sm:inline-flex glass-btn-gold rounded-full px-4 py-2 text-[11px] tracking-[0.06em] uppercase"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Become a Member</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 min-h-[40px] min-w-[40px] bg-[#0C2E73] hover:bg-[#092256] text-white border border-white/35 shadow-md active:scale-95 transition-all"
            >
              {mobileOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
              <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-white sm:hidden">
                {mobileOpen ? 'Close' : 'Menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileHorizontalMenu}
    </>
  );
}
