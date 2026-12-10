import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import BrandMark from './BrandMark';

type NavId = 'home' | 'categories' | 'sell' | 'about' | 'contact';

interface NavLinkItem {
  id: NavId;
  label: string;
  to: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'categories', label: 'Categories', to: '/#categories' },
  { id: 'sell', label: 'Sell on OrgaHome', to: '/sell' },
  { id: 'about', label: 'About Us', to: '/about' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

const PILL_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.7,
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [homeSpyNav, setHomeSpyNav] = useState<'home' | 'categories'>('home');
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const scrollLockRef = useRef<{ target: 'home' | 'categories'; until: number } | null>(null);
  const linkRefs = useRef<Partial<Record<NavId, HTMLAnchorElement | null>>>({});

  const location = useLocation();
  const { scrollY } = useScroll();

  useEffect(() => {
    const syncInitialScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    syncInitialScroll();
  }, []);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 16;
    if (nextScrolled !== scrolled) {
      setScrolled(nextScrolled);
    }
  });

  // Scroll-spy for Home vs Categories when on '/'
  useEffect(() => {
    if (location.pathname !== '/') {
      scrollLockRef.current = null;
      return;
    }

    if (location.hash === '#categories') {
      scrollLockRef.current = { target: 'categories', until: Date.now() + 800 };
      setHomeSpyNav('categories');
    } else {
      setHomeSpyNav('home');
    }

    const updateSpy = () => {
      const lock = scrollLockRef.current;
      if (lock && Date.now() < lock.until) {
        setHomeSpyNav(lock.target);
        return;
      }
      scrollLockRef.current = null;

      const categoriesEl = document.getElementById('categories');
      if (!categoriesEl) {
        setHomeSpyNav('home');
        return;
      }

      const rect = categoriesEl.getBoundingClientRect();
      const headerOffset = 100;
      const insideCategories = rect.top <= headerOffset && rect.bottom > headerOffset;
      setHomeSpyNav(insideCategories ? 'categories' : 'home');

      if (!insideCategories && rect.bottom <= headerOffset && window.location.hash === '#categories') {
        window.history.replaceState(null, '', '/');
      }
    };

    const rafId = window.requestAnimationFrame(updateSpy);
    window.addEventListener('scroll', updateSpy, { passive: true });
    window.addEventListener('resize', updateSpy, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateSpy);
      window.removeEventListener('resize', updateSpy);
    };
  }, [location.pathname, location.hash]);

  const activeNav: NavId | null = (() => {
    if (location.pathname === '/') return homeSpyNav;
    if (location.pathname === '/sell') return 'sell';
    if (location.pathname === '/about') return 'about';
    if (location.pathname === '/contact') return 'contact';
    return null;
  })();

  // Measure horizontal pill coordinates purely relative to the <nav> container (zero FLIP / scroll drift)
  useLayoutEffect(() => {
    let active = true;

    const measureActivePill = () => {
      if (!active) return;
      if (!activeNav) {
        setPillStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }

      const el = linkRefs.current[activeNav];
      if (!el) {
        setPillStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }

      const nextLeft = el.offsetLeft;
      const nextWidth = el.offsetWidth;
      setPillStyle({ left: nextLeft, width: nextWidth, visible: nextWidth > 0 });
    };

    measureActivePill();
    window.addEventListener('resize', measureActivePill, { passive: true });
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(measureActivePill);
    }

    return () => {
      active = false;
      window.removeEventListener('resize', measureActivePill);
    };
  }, [activeNav]);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, item: NavLinkItem) => {
    setMobileOpen(false);

    if (item.id === 'home' && location.pathname === '/') {
      event.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, '', '/');
      }
      scrollLockRef.current = { target: 'home', until: Date.now() + 750 };
      setHomeSpyNav('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (item.id === 'categories' && location.pathname === '/') {
      event.preventDefault();
      scrollLockRef.current = { target: 'categories', until: Date.now() + 750 };
      setHomeSpyNav('categories');
      const el = document.getElementById('categories');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[72px] backdrop-saturate-150 transition-all duration-300 ${
        scrolled
          ? 'border-b border-black/[0.08] bg-white/76 shadow-[0_8px_30px_rgba(15,17,20,0.06)] backdrop-blur-2xl'
          : 'border-b border-black/[0.06] bg-white/82 backdrop-blur-xl'
      }`}
    >
      <div className="relative flex h-[72px] w-full items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          onClick={(e) => {
            setMobileOpen(false);
            if (location.pathname === '/') {
              e.preventDefault();
              if (window.location.hash) {
                window.history.replaceState(null, '', '/');
              }
              scrollLockRef.current = { target: 'home', until: Date.now() + 750 };
              setHomeSpyNav('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="m-0 flex items-center rounded-xl py-0 leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5252]"
          aria-label="OrgaHome Home"
        >
          <BrandMark size="header" />
        </Link>

        {/* Desktop Links Centered Edge-to-Edge With Container-Relative Horizontal Pill */}
        <nav
          className="relative hidden items-center gap-1 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2"
          aria-label="Primary Navigation"
        >
          {/* Single Persistent Horizontal Highlighter (Zero layoutId / Document FLIP Projection) */}
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              x: pillStyle.left,
              width: pillStyle.width,
            }}
            transition={PILL_SPRING}
            className={`pointer-events-none absolute top-0 bottom-0 left-0 z-0 rounded-full border border-[#FF5252]/20 bg-[#FFF1F2] shadow-[0_2px_10px_rgba(255,82,82,0.10)] transition-opacity duration-200 ${
              pillStyle.visible ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {NAV_LINKS.map((item) => {
            const isActive = activeNav === item.id;

            return (
              <Link
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                to={item.to}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative z-10 rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-[#FF5252]'
                    : 'font-medium text-[#374151] hover:bg-black/[0.045] hover:text-[#14171A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right CTA (Text-Only Pill) */}
        <div className="hidden items-center lg:flex">
          <Link
            to="/sell"
            className="inline-flex items-center justify-center rounded-full bg-[#14171A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#272B30] hover:shadow-md active:scale-[0.98]"
          >
            Become a Seller
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#E5E7EB] bg-white p-2 text-[#14171A] transition-colors hover:bg-[#FBF5EC] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-black/[0.06] bg-white/92 backdrop-blur-2xl lg:hidden"
          >
            <div className="w-full space-y-1.5 px-5 py-4 sm:px-8">
              {NAV_LINKS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`block rounded-xl px-4 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-[#FFF1F2] font-semibold text-[#FF5252]'
                        : 'font-medium text-[#14171A] hover:bg-[#FBF5EC]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-2">
                <Link
                  to="/sell"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center rounded-full bg-[#14171A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#272B30]"
                >
                  Become a Seller
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
