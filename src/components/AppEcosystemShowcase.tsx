import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { IMAGE_PATHS } from '../data/brand';
import {
  LateScrollStagger,
  LateScrollStaggerItem,
  LateScrollWidget,
  SpringParallaxFloat,
} from './LateScrollMotion';

const CUSTOMER_FEATURES = [
  {
    title: 'Regional Discovery',
    desc: 'Browse verified makers across Kerala, Rajasthan, Tamil Nadu & more.',
  },
  {
    title: 'UPI, Cards & COD',
    desc: 'Pay seamlessly via UPI, Cards, NetBanking, or Cash on Delivery.',
  },
  {
    title: 'Live Order Tracking',
    desc: 'Follow AWB pickup and transit milestones inside My Orders.',
  },
  {
    title: '7-Day Buyer Returns',
    desc: 'Simple in-app return requests with 5–7 business day refunds.',
  },
];

const SELLER_FEATURES = [
  {
    title: '5-Minute OTP Onboarding',
    desc: 'Verify GSTIN or Non-GST Enrolment ID directly from mobile.',
  },
  {
    title: 'Bank & IFSC Verification',
    desc: 'Automated account validation before publishing live products.',
  },
  {
    title: '48-Hour Order Pipeline',
    desc: 'Accept orders, print labels, and trigger doorstep courier pickup.',
  },
  {
    title: '7-Day NEFT / IMPS Payouts',
    desc: 'Escrow settlements plus GST TCS & Income Tax TDS statements.',
  },
];

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

const phoneStageVariants = {
  initial: (dir: number) => ({
    opacity: 0,
    x: dir * 36,
    y: 18,
    rotateY: dir * -12,
    scale: 0.94,
    filter: 'blur(6px)',
  }),
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
    rotateY: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      type: 'spring' as const,
      stiffness: 210,
      damping: 24,
      mass: 0.9,
    },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -28,
    y: -12,
    rotateY: dir * 10,
    scale: 0.95,
    filter: 'blur(5px)',
    transition: {
      duration: 0.24,
      ease: [0.4, 0, 1, 1] as const,
    },
  }),
};

const leftContentVariants = {
  initial: (dir: number) => ({
    opacity: 0,
    x: dir * 18,
    filter: 'blur(4px)',
  }),
  animate: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.32,
      ease: EASE_SMOOTH,
    },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -14,
    filter: 'blur(4px)',
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1] as const,
    },
  }),
};

export default function AppEcosystemShowcase() {
  const [activeAppTab, setActiveAppTab] = useState<'customer' | 'seller'>('customer');
  const direction = activeAppTab === 'seller' ? 1 : -1;

  const isCustomer = activeAppTab === 'customer';
  const features = isCustomer ? CUSTOMER_FEATURES : SELLER_FEATURES;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF4F0] via-[#FFF9F6] to-[#F3F4F6] py-14 md:py-20">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-[#14171A] sm:text-[28px] lg:text-[32px]">
            Two Apps One Marketplace.
          </h2>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-[#4B5563] sm:text-sm">
            Dedicated Android apps for shoppers and home-based sellers, synced with live order
            tracking, RBI-compliant UPI &amp; card payments, and 7-day escrow settlements.
          </p>
        </div>

        {/* Consistent-Height Showcase Stage Card (Zero Clipping) */}
        <LateScrollWidget>
          <div className="relative mt-9 flex min-h-[540px] items-center rounded-3xl border border-white/80 bg-white/85 px-6 py-8 shadow-xl backdrop-blur-xl md:px-10 md:py-10 lg:min-h-[560px]">
          {/* Morphing Ambient Background Glow Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
          >
            <motion.div
              animate={{
                backgroundColor: isCustomer
                  ? 'rgba(99, 102, 241, 0.14)'
                  : 'rgba(255, 82, 82, 0.16)',
              }}
              transition={{ duration: 0.75, ease: EASE_SMOOTH }}
              className="pointer-events-none absolute -top-16 right-8 h-80 w-80 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                backgroundColor: isCustomer
                  ? 'rgba(255, 82, 82, 0.10)'
                  : 'rgba(245, 158, 11, 0.12)',
              }}
              transition={{ duration: 0.75, ease: EASE_SMOOTH }}
              className="pointer-events-none absolute -bottom-16 right-1/4 h-80 w-80 rounded-full blur-3xl"
            />
          </div>

          <div className="relative z-10 grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Synchronized Left-Side Switch + Feature Cascade */}
            <div className="space-y-6 lg:col-span-6">
              {/* Silky Spring Tab Switcher Inside Widget */}
              <div
                className="inline-flex rounded-full border border-black/10 bg-[#F3F4F6] p-1 shadow-xs"
                role="tablist"
                aria-label="App ecosystem showcase"
              >
                {(
                  [
                    { id: 'customer', label: 'Customer App' },
                    { id: 'seller', label: 'Seller App' },
                  ] as const
                ).map((tab) => {
                  const active = activeAppTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveAppTab(tab.id)}
                      className={`relative rounded-full px-5 py-2 text-xs font-semibold transition-colors ${active ? 'text-white' : 'text-[#4B5563] hover:text-[#14171A]'
                        }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="appTabPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className={`absolute inset-0 rounded-full ${tab.id === 'seller' ? 'bg-[#FF5252]' : 'bg-[#14171A]'
                            }`}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.div
                  key={`left-${activeAppTab}`}
                  custom={direction}
                  variants={leftContentVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-5"
                >
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#14171A] sm:text-2xl">
                      {isCustomer ? 'OrgaHome Customer App' : 'OrgaHome Seller App'}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#4B5563] sm:text-sm">
                      {isCustomer
                        ? 'Discover authentic regional food staples, utensils, textiles, and cultural décor sorted across Indian states—with transparent seller verification, secure UPI, Card & NetBanking checkout, Cash on Delivery, and live order tracking.'
                        : 'Built so any homemaker or artisan can onboard independently on mobile, verify GSTIN or Enrolment ID + bank account, manage orders within the 48-hour SLA, and track 7-day escrow settlements.'}
                    </p>
                  </div>

                  {/* Symmetrical 2x2 Feature Grid on Both Tabs */}
                  <LateScrollStagger
                    key={`features-${activeAppTab}`}
                    staggerDelay={0.07}
                    className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                  >
                    {features.map((feat) => (
                      <LateScrollStaggerItem key={`${activeAppTab}-${feat.title}`} className="flex">
                        <div className="w-full rounded-2xl border border-[#E5E7EB] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-black/15 hover:shadow-md">
                          <p className="font-heading text-[14px] font-semibold leading-snug text-[#14171A]">
                            {feat.title}
                          </p>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-[#6B7280]">
                            {feat.desc}
                          </p>
                        </div>
                      </LateScrollStaggerItem>
                    ))}
                  </LateScrollStagger>

                  <div className="pt-1">
                    {isCustomer ? (
                      <a
                        href="#categories"
                        className="inline-flex items-center justify-center rounded-full bg-[#14171A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#272B30]"
                      >
                        Browse Marketplace Categories
                      </a>
                    ) : (
                      <Link
                        to="/sell"
                        className="inline-flex items-center justify-center rounded-full bg-[#14171A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#272B30]"
                      >
                        View Seller Guide
                      </Link>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Choreographed 3D Right-Side Phone Stage */}
            <SpringParallaxFloat offset={18} className="lg:col-span-6">
              <div
                className="flex min-h-[470px] items-center justify-center py-6"
                style={{ perspective: 1200 }}
              >
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  {isCustomer ? (
                    <motion.div
                      key="phone-stage-customer"
                      custom={direction}
                      variants={phoneStageVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="relative flex items-center justify-center"
                    >
                      {/* Centered Slim Hero Phone */}
                      <motion.div
                        animate={{ y: [0, -7, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        whileHover={{ scale: 1.03, y: -10 }}
                        className="w-[225px] cursor-pointer sm:w-[240px]"
                      >
                        <div className="rounded-[28px] bg-[#16181D] p-[4px] ring-1 ring-black/15 shadow-[0_28px_60px_-18px_rgba(15,17,20,0.28)]">
                          <div className="overflow-hidden rounded-[24px] bg-white">
                            <img
                              src={IMAGE_PATHS.appCustomerHome}
                              alt="OrgaHome Customer App home discovery screen"
                              loading="lazy"
                              decoding="async"
                              className="aspect-[9/19.5] w-full object-cover object-top"
                            />
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="phone-stage-seller"
                      custom={direction}
                      variants={phoneStageVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="relative flex items-center justify-center"
                    >
                      {/* Left Phone: Seller Login (angled, offset, smooth loop) */}
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                        whileHover={{ rotate: 0, scale: 1.04, y: -8, zIndex: 30 }}
                        className="relative z-10 mt-3 w-[195px] -rotate-3 cursor-pointer sm:w-[210px]"
                      >
                        <div className="rounded-[28px] bg-[#16181D] p-[4px] ring-1 ring-black/15 shadow-[0_28px_60px_-18px_rgba(15,17,20,0.28)]">
                          <div className="overflow-hidden rounded-[24px] bg-white">
                            <img
                              src={IMAGE_PATHS.appSellerLogin}
                              alt="OrgaHome Seller App mobile OTP login screen"
                              loading="lazy"
                              decoding="async"
                              className="aspect-[9/19.5] w-full object-cover object-top"
                            />
                          </div>
                        </div>
                      </motion.div>

                      {/* Right Phone: Seller Dashboard (foreground hero, 0.09s staggered entrance, opposite float) */}
                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.09,
                          type: 'spring',
                          stiffness: 210,
                          damping: 24,
                          mass: 0.9,
                        }}
                        className="relative z-20 -ml-4 sm:-ml-2"
                      >
                        <motion.div
                          animate={{ y: [0, 6, 0] }}
                          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                          whileHover={{ rotate: 0, scale: 1.04, y: -8, zIndex: 30 }}
                          className="w-[195px] rotate-2 cursor-pointer sm:w-[210px]"
                        >
                          <div className="rounded-[28px] bg-[#16181D] p-[4px] ring-1 ring-black/15 shadow-[0_28px_60px_-18px_rgba(15,17,20,0.28)]">
                            <div className="overflow-hidden rounded-[24px] bg-white">
                              <img
                                src={IMAGE_PATHS.appSellerDashboard}
                                alt="OrgaHome Seller App orders pipeline and weekly revenue dashboard"
                                loading="lazy"
                                decoding="async"
                                className="aspect-[9/19.5] w-full object-cover object-top"
                              />
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </SpringParallaxFloat>
          </div>
          </div>
        </LateScrollWidget>
      </div>
    </section>
  );
}
