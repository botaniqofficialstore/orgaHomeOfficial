import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ParallaxBanner from '../components/ParallaxBanner';
import { SCROLL_EASE, ScrollReveal } from '../components/ScrollMotion';
import { BRAND_INFO, IMAGE_PATHS } from '../data/brand';

const HERO_HIGHLIGHTS = [
  'Multi-Vendor Indian Marketplace',
  '100% Non-Perishable Curated Goods',
  'Verified Sellers & 7-Day Escrow',
];

const CORE_VALUES = [
  {
    num: '01',
    border: 'border-t-[#D97706]',
    badge: 'bg-[#FEF3C7] text-[#B45309]',
    tag: 'PRODUCT SCOPE',
    title: 'Zero Perishables Focus',
    description:
      'OrgaHome exclusively hosts packaged, shelf-stable, handmade, natural, and cultural goods. We never list fresh perishable fruits or vegetables—ensuring reliable transit across Indian pincodes.',
  },
  {
    num: '02',
    border: 'border-t-[#1BA672]',
    badge: 'bg-[#EBF9F3] text-[#158058]',
    tag: 'SELLER VERIFICATION',
    title: 'Verified Sellers Only',
    description:
      'Every independent maker completes automated mobile OTP verification, GSTIN or Government Enrolment ID validation, pickup address verification, and bank account verification.',
  },
  {
    num: '03',
    border: 'border-t-[#FF5252]',
    badge: 'bg-[#FFF1F2] text-[#E11D48]',
    tag: 'BUYER PROTECTION',
    title: 'Transparent Policies',
    description:
      'Clear 48-hour seller dispatch SLAs, 7-day customer return windows, PhonePe prepaid & COD refund guarantees, and strict prohibition of unverified medical or disease-cure claims.',
  },
  {
    num: '04',
    border: 'border-t-[#4F46E5]',
    badge: 'bg-[#EEF2FF] text-[#4338CA]',
    tag: 'HOME ECONOMY',
    title: 'Empowering Home Entrepreneurs',
    description:
      'Homemakers, women collectives, and rural artisans can turn generational craft and homemade pantry expertise into sustainable digital livelihoods using just a smartphone.',
  },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <div>
      {/* 1. ABOUT HERO — FULL-VIEWPORT & ZERO FACE OVERLAP */}
      <section
        ref={heroRef}
        className="relative flex min-h-[calc(100vh-72px)] flex-col justify-between overflow-hidden bg-[#0F1114]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:left-[24%]"
        >
          <ParallaxBanner
            targetRef={heroRef}
            src={IMAGE_PATHS.homeDecorUtensils}
            alt="Indian home maker handing a packaged OrgaHome craft parcel at her doorstep"
            className="h-full w-full origin-top object-cover object-[58%_15%]"
            isTopHero
            priority
          />
        </div>

        {/* Seamless Gradient Scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0F1114]/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0F1114] lg:via-[#0F1114]/92 lg:via-[32%] lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1114]/85 via-transparent to-transparent"
        />

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-14 lg:px-10">
          <motion.div
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: SCROLL_EASE }}
            className="max-w-[440px]"
          >
            <div className="mb-3 flex items-center gap-2 text-xs text-white/60">
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-white/90">About Us</span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              <span className="block">Built for India&apos;s</span>
              <span className="block text-[#FF5252]">Home Makers.</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-[15px]">
              OrgaHome is an Indian multi-vendor e-commerce marketplace preserving regional crafts,
              kitchen heritage, and natural living while empowering independent home entrepreneurs.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/sell"
                className="rounded-full bg-[#FF5252] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e84545]"
              >
                Become a Seller
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-white/25 bg-white/12 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom 3-Column Highlight Bar */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-8 lg:px-10">
          <div className="grid grid-cols-1 divide-y divide-white/15 overflow-hidden rounded-2xl border border-white/15 bg-[#0F1114]/65 backdrop-blur-xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HERO_HIGHLIGHTS.map((item) => (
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

      {/* 2. STORY & FOUR PILLARS — WARM SANDSTONE CREAM (#FBF5EC) */}
      <section className="bg-[#FBF5EC] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <ScrollReveal className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-[#14171A] sm:text-[30px]">
                Every Region Holds Craftsmanship Worth Sharing
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-[#4B5563] sm:text-[15px] lg:col-span-7">
              <p>
                From wood-pressed coconut and sesame oils in Kerala and Gujarat to cast-iron
                cookware in Tamil Nadu, terracotta diyas in Rajasthan, and pit-loom textiles across
                Indian weaving clusters, India&apos;s finest home essentials come from small family
                workshops and home kitchens.
              </p>
              <p>
                OrgaHome operates as an online marketplace intermediary where independent verified
                sellers list, pack, and fulfill their own creations. Rather than functioning as a
                closed retail warehouse, we provide the verified KYC pipeline, PhonePe payment
                acceptance, Cash on Delivery support, Shiprocket doorstep logistics, and 7-day escrow
                protection that enable small makers to compete safely online.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, index) => (
              <ScrollReveal key={val.num} delay={0.05 * index} className="flex">
                <div
                  className={`flex w-full flex-col justify-between rounded-2xl border border-black/[0.06] border-t-4 ${val.border} bg-white p-6 shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${val.badge}`}
                      >
                        {val.tag}
                      </span>
                      <span className="font-heading text-2xl font-bold text-[#FF5252]">
                        {val.num}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-base font-semibold leading-snug text-[#14171A]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#6B7280] sm:text-sm">
                      {val.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LEGAL ENTITY & MARKETPLACE DISCLOSURE — MODERN SPLIT CARD */}
      <section className="bg-[#F6F7F8] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-black/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.08)] lg:grid-cols-12">
              {/* Left Column (#0F1114) */}
              <div className="bg-[#0F1114] p-8 text-white sm:p-10 lg:col-span-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF7A7A]">
                  LEGAL ENTITY &amp; MARKETPLACE DISCLOSURE
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-[28px]">
                  {BRAND_INFO.ownershipStatement}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/75">
                  Headquartered in Palakkad, Kerala, OrgaHome operates in compliance with the Indian
                  Information Technology Act, 2000 and the Consumer Protection (E-Commerce) Rules,
                  2020. All transactions take place in Indian Rupees (INR) with verified sellers
                  who retain ownership and warranty responsibility for their listed items.
                </p>

                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                  <p className="text-white/90">
                    <span className="font-semibold text-white">Legal Entity:</span>{' '}
                    {BRAND_INFO.legalEntity}
                  </p>
                  <p className="text-white/90">
                    <span className="font-semibold text-white">Registered Address:</span>{' '}
                    {BRAND_INFO.registeredAddress}
                  </p>
                  <p className="text-white/90">
                    <span className="font-semibold text-white">Official Support:</span>{' '}
                    <a
                      href={`mailto:${BRAND_INFO.supportEmail}`}
                      className="transition-colors hover:text-[#FF5252]"
                    >
                      {BRAND_INFO.supportEmail}
                    </a>{' '}
                    •{' '}
                    <a
                      href={BRAND_INFO.supportPhoneHref}
                      className="transition-colors hover:text-[#FF5252]"
                    >
                      {BRAND_INFO.supportPhone}
                    </a>
                  </p>
                </div>
              </div>

              {/* Right Column (White Action Panel) */}
              <div className="flex flex-col justify-between bg-white p-8 sm:p-10 lg:col-span-4">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#14171A]">
                    Ready to Join OrgaHome?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                    Whether you craft cold-pressed oils, cast-iron cookware, clay diyas, or handloom
                    textiles, start selling across your state or pan-India.
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <Link
                    to="/sell"
                    className="flex w-full items-center justify-center rounded-full bg-[#14171A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#272B30]"
                  >
                    Become a Seller
                  </Link>
                  <Link
                    to="/contact"
                    className="flex w-full items-center justify-center rounded-full border border-black/15 px-6 py-3 text-sm font-semibold text-[#14171A] transition-colors hover:bg-[#F3F4F6]"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
