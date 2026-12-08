import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from 'framer-motion';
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

const ACTIVE_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

const HOVER_SPRING = {
  type: 'spring' as const,
  stiffness: 450,
  damping: 35,
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<NavId | null>(null);
  const [homeSpyNav, setHomeSpyNav] = useState<'home' | 'categories'>('home');
  const scrollLockRef = useRef<{ target: 'home' | 'categories'; until: number } | null>(null);

  const location = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 24;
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
      className={`sticky top-0 z-40 border-b border-black/[0.06] bg-white/90 backdrop-blur-xl transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_8px_30px_rgba(0,0,0,0.05)]' : ''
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
          className="rounded-xl py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5252]"
          aria-label="OrgaHome Home"
        >
          <BrandMark size="header" />
        </Link>

        {/* Desktop Links Centered Edge-to-Edge With Spring Highlighter + Magnetic Hover Follower */}
        <LayoutGroup id="navbar-links">
          <nav
            className="relative isolate hidden items-center gap-1 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2"
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeNav === item.id;
              const isHovered = hoveredNav === item.id && !isActive;

              return (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={(e) => handleNavClick(e, item)}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                    isActive
                      ? 'font-semibold text-[#FF5252]'
                      : 'font-medium text-[#374151] hover:text-[#14171A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavHighlighter"
                      transition={ACTIVE_SPRING}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-[#FF5252]/20 bg-[#FFF1F2] shadow-[0_2px_10px_rgba(255,82,82,0.10)]"
                    />
                  )}

                  {isHovered && (
                    <motion.span
                      layoutId="hoverNavHighlighter"
                      transition={HOVER_SPRING}
                      className="pointer-events-none absolute inset-0 -z-20 rounded-full bg-black/[0.045]"
                    />
                  )}

                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </LayoutGroup>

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
            className="overflow-hidden border-t border-[#E5E7EB] bg-white/95 backdrop-blur-xl lg:hidden"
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
