import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { IMAGE_PATHS } from '../data/brand';
import { HOME_FAQS, SELLER_ONBOARDING_STEPS } from '../data/marketplace';
import {
  CATALOG_FILTERS,
  CATALOG_PRODUCTS,
  type CatalogFilterCategory,
  type CatalogProduct,
} from '../data/products';
import ParallaxBanner from '../components/ParallaxBanner';
import ProductDetailModal from '../components/ProductDetailModal';
import CatalogProductCard from '../components/CatalogProductCard';
import AppEcosystemShowcase from '../components/AppEcosystemShowcase';
import CategoryOrbit3D from '../components/CategoryOrbit3D';
import { SCROLL_EASE } from '../components/ScrollMotion';
import {
  LateScrollStagger,
  LateScrollStaggerItem,
  LateScrollWidget,
  SpringParallaxFloat,
} from '../components/LateScrollMotion';

const HERO_HIGHLIGHTS = [
  {
    title: 'Sell With or Without GST',
    subtext: 'GSTIN or free Enrolment ID',
  },
  {
    title: '7-Day Easy Returns',
    subtext: 'Hassle-free buyer protection',
  },
  {
    title: 'Doorstep Courier Pickup',
    subtext: 'Pan-India logistics network',
  },
  {
    title: 'Direct Bank Payouts',
    subtext: '7-day post-delivery settlement',
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const empowermentRef = useRef<HTMLElement>(null);

  const [activeFilter, setActiveFilter] = useState<CatalogFilterCategory>('All');
  const [modalSelection, setModalSelection] = useState<{
    product: CatalogProduct;
    variantIndex: number;
    imageIndex: number;
  } | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredProducts =
    activeFilter === 'All'
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((item) => item.category === activeFilter);

  const scrollToCategories = () => {
    const el = document.getElementById('categories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO (MATTE BLACK CANVAS + SHIFTED PARALLAX PHOTO + LOWER-ANCHORED DOCK) */}
      <section
        ref={heroRef}
        className="relative flex min-h-[calc(100vh-72px)] flex-col justify-between overflow-hidden bg-[#0F1114]"
      >
        {/* Background Photo Container (Centered cleanly to keep woman & family uncropped) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:left-[24%]"
        >
          <ParallaxBanner
            targetRef={heroRef}
            src={IMAGE_PATHS.heroHomemaker}
            alt="Indian homemaker managing her online OrgaHome store and packaged natural products from home"
            className="h-full w-full origin-center object-cover object-[52%_28%]"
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

        {/* Main Hero Content Locked to Navbar Grid With Non-Hiding Staggered Entrance */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pt-10 pb-16 lg:px-8 lg:pb-24">
          <div className="max-w-[460px]">
            <motion.h1
              initial={{ y: 16, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0, ease: SCROLL_EASE }}
              className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
            >
              <span className="block">Crafted in</span>
              <span className="block text-[#FF5252]">Indian Homes.</span>
            </motion.h1>

            <motion.p
              initial={{ y: 16, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.07, ease: SCROLL_EASE }}
              className="mt-3.5 max-w-[440px] text-[13px] font-normal leading-[1.6] text-white/75 sm:text-[13.5px]"
            >
              OrgaHome is India&apos;s curated multi-vendor e-commerce marketplace connecting verified
              homemakers, women entrepreneurs, and regional artisans directly with conscious
              households. From packaged natural superfoods and traditional cookware to cultural home
              décor, every non-perishable creation is crafted in Indian homes and delivered
              nationwide.
            </motion.p>

            <motion.div
              initial={{ y: 16, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.14, ease: SCROLL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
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
            </motion.div>
          </div>
        </div>

        {/* Bottom 4-Column Floating Architectural Highlight Dock */}
        <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-6 pb-4 sm:pb-5 lg:px-8">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {HERO_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ y: 16, opacity: 1 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.21 + idx * 0.07, ease: SCROLL_EASE }}
                className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.12] bg-white/[0.07] px-4 py-3.5 text-center backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.11]"
              >
                <p className="text-[13.5px] font-semibold leading-snug text-white">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-white/60">
                  {item.subtext}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. APP ECOSYSTEM SHOWCASE (IMMEDIATELY BELOW HERO, ABOVE SHOP BY CATEGORY) */}
      <AppEcosystemShowcase />

      {/* 3. CATEGORIES BAND (#categories — FULL-VIEWPORT BACKDROP + +30% HEADER + LOWER CURVED RIBBON) */}
      <section
        id="categories"
        className="relative flex min-h-[620px] w-full scroll-mt-[72px] flex-col justify-between overflow-hidden bg-[#14171A] pt-12 pb-6 lg:min-h-[max(680px,calc(100vh-72px))]"
      >
        {/* Crisp Unblurred Full-Bleed Room Photo + 25% Dark Scrim + Light Top Contrast Wash */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 isolate">
          <img
            src={IMAGE_PATHS.categoryModule}
            alt="Curated handcrafted Indian home décor, brassware, cold-pressed oils, and artisan essentials"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/25" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/55 via-black/22 to-transparent" />
        </div>

        {/* Clean Centered Header (+30% Larger Editorial Scale) */}
        <div className="relative z-20 mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-heading text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-[44px] lg:text-[48px]">
            Shop by Category
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-[17px] font-normal leading-snug text-white/92 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-[19px] lg:text-[20px]">
            Packaged natural, handmade, and cultural essentials across India — zero fresh produce.
          </p>
        </div>

        {/* Interactive 60fps Curved Cinema-Screen Category Chain (Isolated Foreground Layer) */}
        <div className="relative z-20 isolate mt-auto w-full pt-28 pb-2 sm:pt-36">
          <CategoryOrbit3D />
        </div>
      </section>

      {/* 4. SAMPLE MARKETPLACE CATALOG — PURE CRISP WHITE (#FFFFFF) */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <LateScrollWidget>
            <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-[#14171A] sm:text-[28px] lg:text-[32px]">
              Sample Marketplace Catalog
            </h2>
            <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-[#6B7280] sm:text-sm">
              Explore curated non-perishable items and transparent INR pricing available inside the
              OrgaHome Customer App.
            </p>

            {/* Dedicated Category Filter Bar Left-Aligned Directly Below Heading */}
            <div
              className="no-scrollbar mt-5 flex w-fit max-w-full items-center gap-1.5 overflow-x-auto rounded-full bg-[#F3F4F6] p-1"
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
                    className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      selected ? 'text-white' : 'text-[#14171A]/80 hover:text-[#14171A]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="catalogFilterPill"
                        layout="position"
                        transition={{ duration: 0.35, ease: SCROLL_EASE }}
                        className="absolute inset-0 rounded-full bg-[#14171A]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </LateScrollWidget>

          <LateScrollStagger
            staggerDelay={0.07}
            className="mt-6 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredProducts.map((product) => (
              <LateScrollStaggerItem key={product.id} className="flex">
                <CatalogProductCard
                  product={product}
                  onOpenDetails={(item, variantIndex, imageIndex) =>
                    setModalSelection({ product: item, variantIndex, imageIndex })
                  }
                />
              </LateScrollStaggerItem>
            ))}
          </LateScrollStagger>
        </div>
      </section>

      {/* 5. HOMEMAKER EMPOWERMENT BANNER (RIGHT-ALIGNED TEXT OVER PARALLAX PHOTO) */}
      <section
        ref={empowermentRef}
        className="relative flex min-h-[540px] items-center overflow-hidden bg-[#0F1114] py-14 text-white md:py-20"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <ParallaxBanner
            targetRef={empowermentRef}
            src={IMAGE_PATHS.sellerPacking}
            alt="Indian homemaker packing orders and applying barcode shipping labels at home"
            className="origin-top object-cover object-[28%_10%]"
            parallaxRange={[-10, 10]}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0F1114]/88 via-[#0F1114]/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SpringParallaxFloat offset={20} className="ml-auto max-w-md">
            <div className="rounded-2xl border border-white/15 bg-[#0F1114]/75 p-7 backdrop-blur-md">
              <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-[28px] lg:text-[32px]">
                Turn Your Home Skill Into a Brand.
              </h2>

              <p className="mt-3.5 text-[13px] leading-relaxed text-gray-200 sm:text-sm">
                Indian homemakers, women-led collectives, and independent artisans craft remarkable
                pantry oils, utensils, textiles, and home goods every day. OrgaHome handles GST or
                Enrolment ID verification, doorstep courier pickups, secure UPI &amp; card
                checkout, and bank payouts right from your phone.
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
            </div>
          </SpringParallaxFloat>
        </div>
      </section>

      {/* 6. 4-STEP SELLER ONBOARDING + DUAL TAX PATHS — MATTE OBSIDIAN BLACK (#0F1114) */}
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
          <LateScrollWidget className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-[32px]">
                Start Selling in 4 Steps
              </h2>
              <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-white/70 sm:text-sm">
                Every seller completes automated mobile OTP, GSTIN or Government Enrolment ID,
                pickup address, and bank account verification before going live.
              </p>
            </div>
            <span className="inline-flex shrink-0 self-start rounded-full border border-white/10 bg-white/[0.07] px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-white/75 sm:self-auto">
              MOBILE APP ONBOARDING
            </span>
          </LateScrollWidget>

          {/* 4 Sleek Matte Charcoal Cards (No Number Badges or Connector Track) */}
          <LateScrollStagger
            staggerDelay={0.08}
            className="relative z-10 mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SELLER_ONBOARDING_STEPS.map((step) => (
              <LateScrollStaggerItem key={step.title} className="flex">
                <div className="group flex w-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#16191F] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5252]/45 hover:bg-[#1B1F27] hover:shadow-[0_12px_32px_rgba(255,82,82,0.10)]">
                  <div>
                    <div
                      className="mb-4 h-1 w-8 rounded-full bg-[#FF5252] transition-all duration-300 group-hover:w-16"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-base font-semibold leading-snug text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/65">
                      {step.description}
                    </p>
                  </div>
                </div>
              </LateScrollStaggerItem>
            ))}
          </LateScrollStagger>

          {/* Single Compact Compliant Seller Onboarding Strip */}
          <LateScrollWidget delay={0.15} className="mt-8">
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.10] bg-[#161920] px-6 py-5 sm:px-8 lg:flex-row lg:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF7A7A]">
                  GOVERNMENT-COMPLIANT INDIAN SELLER ONBOARDING
                </p>
                <h3 className="mt-1 font-heading text-base font-semibold text-white sm:text-lg">
                  Sell With Regular GSTIN or Without GST (Free Govt. Enrolment ID)
                </h3>
                <p className="mt-1 text-[13px] text-white/65">
                  Ship nationwide with Regular GSTIN or sell within your home state at 0% GST TCS
                  using a free Government GST Enrolment ID.
                </p>
              </div>
              <Link
                to="/sell"
                className="inline-flex shrink-0 items-center justify-center self-start rounded-full bg-[#FF5252] px-5 py-2.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#e84545] sm:text-sm lg:self-auto"
              >
                Explore Seller Options
              </Link>
            </div>
          </LateScrollWidget>
        </div>
      </section>

      {/* 7. QUICK ANSWERS / FAQ — SOFT WARM MIST (#F3F4F6) */}
      <section className="bg-[#F3F4F6] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <LateScrollWidget className="lg:col-span-4">
              <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-[#14171A] sm:text-[28px] lg:text-[32px]">
                Quick Answers
              </h2>
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#4B5563] sm:text-sm">
                Clear answers regarding GST vs Non-GST Enrolment ID, doorstep courier pickups,
                returns, and statutory compliance.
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
            </LateScrollWidget>

            <LateScrollWidget delay={0.08} className="space-y-3 lg:col-span-8">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xs transition-colors hover:border-[#14171A]/30"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-heading text-[15px] font-semibold leading-snug text-[#14171A] sm:text-base">
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.24, ease: SCROLL_EASE }}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F3F4F6] text-[#14171A]"
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5 text-[#FF5252]" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#E5E7EB] px-5 py-4 text-[13px] leading-relaxed text-[#374151] sm:text-sm">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </LateScrollWidget>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={modalSelection?.product ?? null}
        initialVariantIndex={modalSelection?.variantIndex ?? 0}
        initialImageIndex={modalSelection?.imageIndex ?? 0}
        onClose={() => setModalSelection(null)}
      />
    </div>
  );
}
