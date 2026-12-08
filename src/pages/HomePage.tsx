import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { BRAND_INFO, IMAGE_PATHS } from '../data/brand';
import {
  ALLOWED_CATEGORIES,
  CATALOG_FILTERS,
  FEATURED_PRODUCTS,
  HOME_FAQS,
  SELLER_ONBOARDING_STEPS,
  type CatalogFilter,
  type MarketplaceProduct,
} from '../data/marketplace';
import ParallaxBanner from '../components/ParallaxBanner';
import ProductDetailModal from '../components/ProductDetailModal';
import AppEcosystemShowcase from '../components/AppEcosystemShowcase';
import { SCROLL_EASE, ScrollReveal } from '../components/ScrollMotion';

const HERO_TRUST_ITEMS = [
  'Sell With or Without GST',
  '7-Day Easy Returns',
  'Shiprocket Doorstep Pickup',
  'Direct Bank Payouts',
];

const CATEGORY_ACCENTS = [
  {
    border: 'border-t-[#D97706]',
    badge: 'bg-[#FEF3C7] text-[#B45309]',
    tag: 'Pantry',
  },
  {
    border: 'border-t-[#1BA672]',
    badge: 'bg-[#EBF9F3] text-[#158058]',
    tag: 'Kitchen',
  },
  {
    border: 'border-t-[#FF5252]',
    badge: 'bg-[#FFF1F2] text-[#E11D48]',
    tag: 'Décor',
  },
  {
    border: 'border-t-[#4F46E5]',
    badge: 'bg-[#EEF2FF] text-[#4338CA]',
    tag: 'Personal Care',
  },
  {
    border: 'border-t-[#E11D48]',
    badge: 'bg-[#FFE4E6] text-[#BE123C]',
    tag: 'Handloom',
  },
  {
    border: 'border-t-[#CA8A04]',
    badge: 'bg-[#FEF9C3] text-[#A16207]',
    tag: 'Baby & Kids',
  },
  {
    border: 'border-t-[#9A3412]',
    badge: 'bg-[#FFEDD5] text-[#9A3412]',
    tag: 'Garden',
  },
  {
    border: 'border-t-[#0F766E]',
    badge: 'bg-[#CCFBF1] text-[#0F766E]',
    tag: 'Pet Care',
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const craftsBannerRef = useRef<HTMLDivElement>(null);
  const empowermentRef = useRef<HTMLElement>(null);

  const [activeFilter, setActiveFilter] = useState<CatalogFilter>('All');
  const [selectedProduct, setSelectedProduct] = useState<MarketplaceProduct | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredProducts =
    activeFilter === 'All'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((item) => item.filterCategory === activeFilter);

  const scrollToCategories = () => {
    const el = document.getElementById('categories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO (MATTE BLACK CANVAS + SHIFTED PARALLAX PHOTO + ALIGNED TRUST BAR) */}
      <section
        ref={heroRef}
        className="relative flex min-h-[600px] flex-col justify-between overflow-hidden bg-[#0F1114] lg:min-h-[calc(100vh-76px)]"
      >
        {/* Background Photo Container (Shifted right on desktop so face sits clear of text) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:left-[26%]"
        >
          <ParallaxBanner
            targetRef={heroRef}
            src={IMAGE_PATHS.heroHomemaker}
            alt="Indian homemaker managing her online OrgaHome store and packaged natural products from home"
            className="h-full w-full origin-top object-cover object-[50%_12%]"
            isTopHero
            priority
          />
        </div>

        {/* Seamless Directional Scrim + Bottom Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0F1114]/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0F1114] lg:via-[#0F1114]/92 lg:via-[32%] lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1114]/85 via-transparent to-transparent"
        />

        {/* Main Hero Content Locked to Navbar Grid */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-14 lg:px-8 lg:py-20">
          <motion.div
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: SCROLL_EASE }}
            className="max-w-[430px]"
          >
            <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              <span className="block">Made in</span>
              <span className="block text-[#FF5252]">Indian Homes.</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-[15px]">
              Authentic packaged superfoods, clay &amp; cast-iron cookware, festive crafts, and
              natural living — sourced directly from verified Indian home makers.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToCategories}
                className="rounded-full bg-[#FF5252] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e84545] active:scale-[0.98]"
              >
                Explore Categories
              </button>
              <Link
                to="/sell"
                className="rounded-full border border-white/25 bg-white/12 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                Start Selling From Home
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom 4-Column Trust Bar Aligned to Navbar Edges */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-7 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-white/15 overflow-hidden rounded-2xl border border-white/15 bg-[#0F1114]/60 backdrop-blur-xl lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {HERO_TRUST_ITEMS.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center px-4 py-3.5 text-center text-xs font-medium tracking-wide text-white/95 sm:text-[13px]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES BAND (#categories — WARM SANDSTONE CREAM #FBF5EC) */}
      <section id="categories" className="scroll-mt-16 bg-[#FBF5EC] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-[#14171A] sm:text-[28px] lg:text-[32px]">
              Shop by Category
            </h2>
            <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-[#4B5563] sm:text-sm">
              Packaged natural, handmade, and cultural essentials across India — no fresh produce.
            </p>
          </ScrollReveal>

          {/* Wide Cinematic Crafts Banner */}
          <div
            ref={craftsBannerRef}
            className="group relative mt-7 h-[280px] overflow-hidden rounded-3xl shadow-lg md:h-[360px]"
          >
            <ParallaxBanner
              targetRef={craftsBannerRef}
              src={IMAGE_PATHS.indianCraftsGrid}
              alt="Cold-pressed moringa and black seed oils, Kerala green cardamom, black pepper, brass bowl, clay diyas, and handloom textiles"
              className="object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1114]/80 via-[#0F1114]/15 to-transparent" />
            <div className="absolute right-0 bottom-0 left-0 p-6 sm:p-8">
              <p className="font-heading text-sm font-semibold text-white sm:text-base">
                Handpicked from Kerala, Rajasthan, Tamil Nadu, Gujarat &amp; beyond
              </p>
            </div>
          </div>

          {/* Compact 8-Card Colorful Bento Grid */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ALLOWED_CATEGORIES.map((category, index) => {
              const accent = CATEGORY_ACCENTS[index % CATEGORY_ACCENTS.length];
              return (
                <ScrollReveal key={category.id} delay={index * 0.05} className="flex">
                  <div
                    className={`flex w-full flex-col justify-between rounded-2xl border border-[#E5E7EB] border-t-4 ${accent.border} bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${accent.badge}`}
                        >
                          {accent.tag}
                        </span>
                        <span className="font-heading text-xs font-bold text-[#9CA3AF]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="mt-3.5 font-heading text-[15px] font-semibold leading-snug text-[#14171A] sm:text-base">
                        {category.name}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#6B7280] sm:text-sm">
                        {category.shortDesc}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-[11px] font-medium text-[#14171A]/75">
                      {category.examples}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. POPULAR ON ORGAHOME — PURE CRISP WHITE (#FFFFFF) */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <ScrollReveal>
              <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-[#14171A] sm:text-[28px] lg:text-[32px]">
                Popular on OrgaHome
              </h2>
              <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-[#6B7280] sm:text-sm">
                Transparent INR pricing directly from verified home makers and artisan workshops.
              </p>
            </ScrollReveal>

            {/* Single-Row Sliding layoutId Filter Pills */}
            <div
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-full bg-[#F3F4F6] p-1"
              role="tablist"
              aria-label="Filter catalog"
            >
              {CATALOG_FILTERS.map((filter) => {
                const selected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${selected ? 'text-white' : 'text-[#14171A]/80 hover:text-[#14171A]'
                      }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="catalogFilterPill"
                        transition={{ duration: 0.35, ease: SCROLL_EASE }}
                        className="absolute inset-0 rounded-full bg-[#14171A]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, idx) => (
              <ScrollReveal key={product.id} delay={idx * 0.05} className="flex">
                <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)]">
                  {/* Top Editorial Accent Header */}
                  <div
                    className={`flex h-16 items-center justify-between px-4 ${product.headerTintClass}`}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em]">
                      {product.microLabel}
                    </span>
                    <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-[#14171A]">
                      {product.originState}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-2 font-heading text-[15px] font-semibold leading-snug text-[#14171A]">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-[#6B7280]">
                      {product.description}
                    </p>
                    <p className="mt-3 text-[11px] text-[#8A94A6]">
                      {product.sellerBadge} • 7-Day Return
                    </p>

                    {/* Card Footer */}
                    <div className="mt-auto pt-3">
                      <div className="flex items-center justify-between border-t border-black/[0.05] pt-3">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-heading text-base font-bold text-[#14171A]">
                            ₹{product.priceInr.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] font-medium text-[#6B7280]">
                            / {product.shortPackTag}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="rounded-full bg-[#F3F4F6] px-3.5 py-1.5 text-xs font-semibold text-[#14171A] transition-colors hover:bg-[#14171A] hover:text-white"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOMEMAKER EMPOWERMENT BANNER (RIGHT-ALIGNED TEXT OVER PARALLAX PHOTO) */}
      <section
        ref={empowermentRef}
        className="relative flex min-h-[540px] items-center overflow-hidden bg-[#0F1114] py-14 text-white md:py-20"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <ParallaxBanner
            targetRef={empowermentRef}
            src={IMAGE_PATHS.sellerPacking}
            alt="Indian homemaker packing orders and applying barcode shipping labels at home"
            className="object-left"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0F1114]/88 via-[#0F1114]/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="ml-auto max-w-md rounded-2xl border border-white/15 bg-[#0F1114]/75 p-7 backdrop-blur-md">
            <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-[28px] lg:text-[32px]">
              Turn Your Home Skill Into a Brand.
            </h2>

            <p className="mt-3.5 text-[13px] leading-relaxed text-gray-200 sm:text-sm">
              Indian homemakers, women-led collectives, and independent artisans craft remarkable
              pantry oils, utensils, textiles, and home goods every day. OrgaHome handles GST or
              Enrolment ID verification, Shiprocket doorstep pickups, PhonePe checkout, and bank
              payouts right from your phone.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {[
                { value: '0% TCS', label: 'Enrolment ID' },
                { value: '48-Hr', label: 'Dispatch SLA' },
                { value: '7-Day', label: 'Bank Payout' },
              ].map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-xl border border-white/10 bg-[#16191E]/85 p-3"
                >
                  <p className="font-heading text-sm font-bold text-[#FF5252] sm:text-base">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-gray-300">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Link
                to="/sell"
                className="inline-flex items-center justify-center rounded-full bg-[#FF5252] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff3838]"
              >
                Start Selling Today
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. 4-STEP SELLER ONBOARDING + DUAL TAX PATHS — MATTE OBSIDIAN BLACK (#0F1114) */}
      <section className="relative overflow-hidden bg-[#0F1114] py-14 text-white md:py-20">
        {/* Subtle Radial Warm Coral Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#FF5252]/[0.06] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#FF5252]/[0.06] blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-[28px] lg:text-[32px]">
              Start Selling in 4 Steps
            </h2>
            <p className="mt-2.5 text-[13px] leading-relaxed text-gray-300 sm:text-sm">
              Every seller completes automated mobile OTP, GSTIN or Government Enrolment ID,
              pickup address, and bank account verification before going live.
            </p>
          </ScrollReveal>

          {/* 4 Elevated Glass Cards (#16191E) */}
          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {SELLER_ONBOARDING_STEPS.map((step, idx) => {
              const isSelected = activeStepIndex === idx;
              return (
                <ScrollReveal key={step.stepNumber} delay={idx * 0.05} className="flex">
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`w-full rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${isSelected
                      ? 'border-[#FF5252] bg-[#16191E]'
                      : 'border-white/10 bg-[#16191E] hover:border-white/25'
                      }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-heading text-3xl font-bold leading-none text-[#FF5252]">
                        {step.stepNumber}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-300">
                        {step.badgeText}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-[15px] font-semibold leading-snug text-white sm:text-base">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#1BA672]">{step.subtitle}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-gray-300 sm:text-sm">
                      {step.description}
                    </p>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Contrasting Comparison Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left: Crisp White Card — With GSTIN */}
            <ScrollReveal className="rounded-3xl bg-white p-7 text-[#14171A] shadow-xl sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#14171A] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  With GSTIN — Pan-India
                </span>
                <span className="text-xs font-semibold text-[#1BA672]">0.5% Sec 52 TCS</span>
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#14171A]">
                Sell Across India With Regular GSTIN
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-[#374151] sm:text-sm">
                <li className="flex items-start gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1BA672]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Regular GSTIN:</strong> Pan-India selling across all serviceable
                    states, 0.5% Sec 52 GST TCS, and ITC-eligible B2B fee invoice.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1BA672]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Composition GSTIN:</strong> Home-state selling within your registered
                    state, 0.5% Sec 52 GST TCS, non-ITC.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1BA672]"
                    aria-hidden="true"
                  />
                  <span>
                    Automated GSTIN check + verified bank account &amp; IFSC validation before going
                    live.
                  </span>
                </li>
              </ul>
            </ScrollReveal>

            {/* Right: Soft Warm Coral Card — Without GST Enrolment ID */}
            <ScrollReveal
              delay={0.06}
              className="flex flex-col justify-between rounded-3xl border border-[#FECDD3] bg-[#FFF2EE] p-7 text-[#14171A] shadow-xl sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FF5252] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Without GST — Enrolment ID
                  </span>
                  <span className="text-xs font-semibold text-[#FF5252]">0% GST TCS</span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#14171A]">
                  Sell in Your Home State With Free Enrolment ID
                </h3>
                <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-[#374151] sm:text-sm">
                  <li className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5252]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Zero GST Registration Cost:</strong> Generate a free Government GST
                      Enrolment ID online as an unregistered small supplier.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5252]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Intra-State Selling:</strong> Ship orders to buyers inside your
                      registered home state via Shiprocket.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5252]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>0% GST TCS:</strong> Zero GST TCS deduction on intra-state Enrolment
                      ID sales; direct NEFT/IMPS bank payouts.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 border-t border-[#FECDD3] pt-4">
                <a
                  href={BRAND_INFO.gstEnrolmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full bg-[#14171A] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#272B30]"
                >
                  👉 Generate Free Government GST Enrolment ID
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. APP ECOSYSTEM SHOWCASE (CHOREOGRAPHED 3D STAGE & MORPHING GLOW) */}
      <AppEcosystemShowcase />

      {/* 7. QUICK ANSWERS / FAQ — SOFT WARM MIST (#F3F4F6) */}
      <section className="bg-[#F3F4F6] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-4">
              <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-[#14171A] sm:text-[28px] lg:text-[32px]">
                Quick Answers
              </h2>
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#4B5563] sm:text-sm">
                Clear answers regarding GST vs Non-GST Enrolment ID, Shiprocket pickups, returns,
                and statutory compliance.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
                <Link
                  to="/privacy-policy"
                  className="rounded-full border border-[#D1D5DB] bg-white px-3.5 py-1.5 text-[#14171A] transition-colors hover:border-[#14171A]"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms-and-conditions"
                  className="rounded-full border border-[#D1D5DB] bg-white px-3.5 py-1.5 text-[#14171A] transition-colors hover:border-[#14171A]"
                >
                  Terms
                </Link>
                <Link
                  to="/refund-and-return-policy"
                  className="rounded-full border border-[#D1D5DB] bg-white px-3.5 py-1.5 text-[#14171A] transition-colors hover:border-[#14171A]"
                >
                  Refund Policy
                </Link>
                <Link
                  to="/shipping-policy"
                  className="rounded-full border border-[#D1D5DB] bg-white px-3.5 py-1.5 text-[#14171A] transition-colors hover:border-[#14171A]"
                >
                  Shipping Policy
                </Link>
              </div>
            </ScrollReveal>

            <div className="space-y-3 lg:col-span-8">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <ScrollReveal key={faq.question} delay={idx * 0.05}>
                    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xs transition-colors hover:border-[#14171A]/30">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="font-heading text-[15px] font-semibold leading-snug text-[#14171A] sm:text-base">
                          {faq.question}
                        </span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F3F4F6] text-[#14171A]">
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5 text-[#FF5252]" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            transition={{ duration: 0.24, ease: SCROLL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-[#E5E7EB] px-5 py-4 text-[13px] leading-relaxed text-[#374151] sm:text-sm">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
