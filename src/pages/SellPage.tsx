import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import CustomSelect from '../components/CustomSelect';
import ParallaxBanner from '../components/ParallaxBanner';
import { SCROLL_EASE } from '../components/ScrollMotion';
import {
  LateScrollStagger,
  LateScrollStaggerItem,
  LateScrollWidget,
  SpringParallaxFloat,
} from '../components/LateScrollMotion';
import SubmissionSuccessModal, {
  type SubmissionSuccessData,
} from '../components/SubmissionSuccessModal';
import { BRAND_INFO, IMAGE_PATHS } from '../data/brand';
import { ALLOWED_CATEGORIES } from '../data/marketplace';
import { submitSellerInterest, wakeUpBackend } from '../services/publicFormApi';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi (NCT)',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

interface SellerFormState {
  name: string;
  mobile: string;
  state: string;
  hasGst: string;
  category: string;
}

const HERO_HIGHLIGHTS = [
  {
    title: 'Regular GSTIN — Pan-India',
    subtext: 'Ship across all serviceable Indian states',
  },
  {
    title: 'Enrolment ID — 0% GST TCS',
    subtext: 'Free intra-state onboarding on GST portal',
  },
  {
    title: '7-Day Direct NEFT / IMPS Payouts',
    subtext: 'Settled after 7-day buyer return window',
  },
];

const OPERATIONS_CARDS = [
  {
    num: '01',
    title: 'Automated Seller KYC',
    desc: 'Mobile OTP check, GSTIN or Enrolment ID verification, and automated bank account + IFSC holder verification before store activation.',
  },
  {
    num: '02',
    title: '48-Hour Dispatch SLA',
    desc: 'Sellers accept incoming orders and mark shipments ready within 48 hours. Unaccepted orders auto-cancel to protect buyer trust.',
  },
  {
    num: '03',
    title: 'Doorstep Courier Pickup',
    desc: 'Generate shipping labels directly inside the Seller App. Verified nationwide courier partners pick up parcels from your registered home or studio address.',
  },
  {
    num: '04',
    title: '7-Day Escrow Settlement',
    desc: 'Once the 7-day post-delivery return window closes cleanly, net proceeds settle via NEFT/IMPS directly to your verified bank account.',
  },
];

const WITH_GST_SPECS = [
  {
    label: 'Pan-India Reach',
    detail:
      'Regular GSTIN unlocks shipping across all serviceable Indian states with B2B fee invoice (ITC eligible).',
  },
  {
    label: 'Composition Option',
    detail:
      'Composition GSTIN sellers can sell within their registered home state (0.5% TCS, non-ITC).',
  },
  {
    label: 'Automated Tax Ledger',
    detail:
      'Instant GSTIN verification plus GST TCS & Income Tax TDS statements in your Seller App.',
  },
];

const WITHOUT_GST_SPECS = [
  {
    label: 'No Regular GST Needed',
    detail:
      'Unregistered homemakers and small artisans can onboard using a free Government GST Enrolment ID.',
  },
  {
    label: 'Home-State Delivery',
    detail:
      'Orders are automatically enabled for buyers inside your registered home state via verified courier partners.',
  },
  {
    label: 'Zero GST TCS Deduction',
    detail: 'Intra-state sales through an Enrolment ID carry 0% GST TCS.',
  },
];

const INITIAL_SELLER_FORM: SellerFormState = {
  name: '',
  mobile: '',
  state: 'Kerala',
  hasGst: 'no-enrolment',
  category: ALLOWED_CATEGORIES[0].name,
};

const GST_REGISTRATION_OPTIONS = [
  { value: 'no-enrolment', label: 'No — Free GST Enrolment ID' },
  { value: 'yes-regular', label: 'Yes — Regular GSTIN (Pan-India)' },
  { value: 'yes-composition', label: 'Yes — Composition GSTIN' },
];

const CATEGORY_OPTIONS = ALLOWED_CATEGORIES.map((cat) => ({
  value: cat.name,
  label: cat.name,
}));

export default function SellPage() {
  const heroRef = useRef<HTMLElement>(null);
  const slowTimerRef = useRef<number | null>(null);

  const [form, setForm] = useState<SellerFormState>(INITIAL_SELLER_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof SellerFormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSlowConnecting, setIsSlowConnecting] = useState(false);
  const [modalData, setModalData] = useState<SubmissionSuccessData | null>(null);
  const [lastSubmittedRef, setLastSubmittedRef] = useState('');
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    wakeUpBackend();
    return () => {
      if (slowTimerRef.current !== null) {
        window.clearTimeout(slowTimerRef.current);
      }
    };
  }, []);

  const updateField = <K extends keyof SellerFormState>(field: K, value: SellerFormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (apiError) {
      setApiError('');
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof SellerFormState, string>> = {};
    let firstInvalidId: string | null = null;

    if (form.name.trim().length < 3) {
      nextErrors.name =
        'Please enter your full name or home store name (at least 3 characters).';
      firstInvalidId ??= 'seller-name';
    }

    const digitsOnly = form.mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
      firstInvalidId ??= 'seller-mobile';
    }

    if (!form.state) {
      nextErrors.state = 'Please select your State or Union Territory.';
      firstInvalidId ??= 'seller-state';
    }

    if (!form.hasGst) {
      nextErrors.hasGst = 'Please select your GST registration status.';
      firstInvalidId ??= 'seller-gst';
    }

    if (!form.category) {
      nextErrors.category = 'Please select your primary product category.';
      firstInvalidId ??= 'seller-category';
    }

    setErrors(nextErrors);
    if (firstInvalidId) {
      document.getElementById(firstInvalidId)?.focus();
      return false;
    }
    return true;
  };

  const gstLabel =
    GST_REGISTRATION_OPTIONS.find((opt) => opt.value === form.hasGst)?.label ??
    'No — Free GST Enrolment ID';

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting || !validate()) return;

    const trimmedName = form.name.trim();
    const cleanedMobile = form.mobile.replace(/\D/g, '');
    const selectedState = form.state;
    const selectedCategory = form.category;
    const selectedGst = gstLabel;

    setIsSubmitting(true);
    setIsSlowConnecting(false);
    setApiError('');
    if (slowTimerRef.current !== null) {
      window.clearTimeout(slowTimerRef.current);
    }
    slowTimerRef.current = window.setTimeout(() => {
      setIsSlowConnecting(true);
    }, 4000);

    try {
      const response = await submitSellerInterest({
        name: trimmedName,
        phone: cleanedMobile,
        state: selectedState,
        gstStatus: selectedGst,
        category: selectedCategory,
      });
      setLastSubmittedRef(response.referenceId);
      setModalData({
        referenceId: response.referenceId,
        microTag: 'SELLER ONBOARDING DESK',
        title: 'Seller Interest Registered',
        details: [
          { label: 'Applicant / Store', value: trimmedName },
          { label: 'State & GST Status', value: `${selectedState} • ${selectedGst}` },
          { label: 'Primary Category', value: selectedCategory },
        ],
      });
      setForm(INITIAL_SELLER_FORM);
      setErrors({});
    } catch (error) {
      setApiError(
        error instanceof Error && error.message
          ? error.message
          : 'Unable to reach our server right now. Please try again in a moment, or contact us directly at orgahomesupport@gmail.com / +91 73060 45755.'
      );
    } finally {
      if (slowTimerRef.current !== null) {
        window.clearTimeout(slowTimerRef.current);
        slowTimerRef.current = null;
      }
      setIsSlowConnecting(false);
      setIsSubmitting(false);
    }
  };

  const scrollToForm = () => {
    const el = document.getElementById('seller-interest-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. SELL PAGE HERO — FULL-VIEWPORT & ZERO FACE OVERLAP */}
      <section
        ref={heroRef}
        className="relative flex min-h-[calc(100vh-72px)] flex-col justify-between overflow-hidden bg-[#0F1114]"
      >
        {/* Background Photo Shifted Right on Desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:left-[24%]"
        >
          <ParallaxBanner
            targetRef={heroRef}
            src={IMAGE_PATHS.sellerCelebration}
            fallbackSrc={IMAGE_PATHS.heroHomemaker}
            alt="Indian family celebrating online orders and payouts on the OrgaHome Seller App"
            className="h-full w-full origin-top object-cover object-[55%_18%]"
            isTopHero
            priority
          />
        </div>

        {/* Seamless Scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0F1114]/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0F1114] lg:via-[#0F1114]/92 lg:via-[32%] lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1114]/85 via-transparent to-transparent"
        />

        {/* Hero Copy Locked to Home Hero Architecture */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pt-10 pb-16 lg:px-8 lg:pb-24">
          <div className="max-w-[460px]">
            <motion.h1
              initial={{ y: 16, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0, ease: SCROLL_EASE }}
              className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
            >
              <span className="block">Build Your Brand</span>
              <span className="block text-[#FF5252]">From Home.</span>
            </motion.h1>

            <motion.p
              initial={{ y: 16, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.07, ease: SCROLL_EASE }}
              className="mt-3.5 max-w-[440px] text-[13px] font-normal leading-[1.6] text-white/75 sm:text-[13.5px]"
            >
              Built for Indian homemakers, women entrepreneurs, and regional artisans. Onboard with
              a Regular GSTIN for pan-India shipping or a free Government GST Enrolment ID for
              home-state sales.
            </motion.p>

            <motion.div
              initial={{ y: 16, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.14, ease: SCROLL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={scrollToForm}
                className="rounded-full bg-[#FF5252] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e84545] active:scale-[0.98]"
              >
                Register Your Interest
              </button>
              <a
                href={BRAND_INFO.gstEnrolmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 bg-white/12 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                Official GST Portal
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom 3-Column Floating Architectural Highlight Dock */}
        <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-6 pb-4 sm:pb-5 lg:px-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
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

      {/* 2. "WITH GST OR WITHOUT GST" — MODERN 2026 COMPARISON CARDS */}
      <section className="bg-[#FBF5EC] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <LateScrollWidget className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-[#14171A] sm:text-[28px] lg:text-[32px]">
              With GST or Without GST
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Compliant Indian e-commerce onboarding for GST-registered businesses and unregistered
              home makers alike.
            </p>
          </LateScrollWidget>

          <LateScrollStagger
            staggerDelay={0.1}
            className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2"
          >
            {/* Left Card: With GSTIN — Crisp Architectural White */}
            <LateScrollStaggerItem className="flex">
              <div className="flex w-full flex-col justify-between rounded-3xl border border-black/[0.08] bg-white p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#14171A] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      WITH GSTIN
                    </span>
                    <span className="rounded-full bg-[#F3F4F6] px-3 py-1 text-xs font-semibold text-[#14171A]">
                      0.5% Sec 52 TCS
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-[#14171A]">
                    Regular &amp; Composition GSTIN
                  </h3>

                  <div className="mt-5 divide-y divide-black/[0.06]">
                    {WITH_GST_SPECS.map((row) => (
                      <div key={row.label} className="py-3.5 first:pt-0 last:pb-0">
                        <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#14171A]">
                          {row.label}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#4B5563] sm:text-sm">
                          {row.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-black/[0.06] pt-5">
                  <p className="inline-block rounded-full bg-[#F3F4F6] px-3.5 py-1.5 text-xs font-medium text-[#374151]">
                    Ideal for established cooperatives, oil units &amp; nationwide makers.
                  </p>
                </div>
              </div>
            </LateScrollStaggerItem>

            {/* Right Card: Without GST / Enrolment ID — Signature Highlighted Card */}
            <LateScrollStaggerItem className="flex">
              <div className="flex w-full flex-col justify-between rounded-3xl border border-[#FF5252]/25 bg-gradient-to-br from-[#FFF5F4] via-white to-[#FFF0EE] p-7 shadow-[0_12px_36px_rgba(255,82,82,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FF5252] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      WITHOUT GST (ENROLMENT ID)
                    </span>
                    <span className="rounded-full border border-[#1BA672]/25 bg-[#EBF9F3] px-3 py-1 text-xs font-semibold text-[#158058]">
                      0% GST TCS
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-[#14171A]">
                    Sell Intra-State Without Regular GST
                  </h3>

                  <div className="mt-5 divide-y divide-[#FF5252]/10">
                    {WITHOUT_GST_SPECS.map((row) => (
                      <div key={row.label} className="py-3.5 first:pt-0 last:pb-0">
                        <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#14171A]">
                          {row.label}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#4B5563] sm:text-sm">
                          {row.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#FF5252]/15 pt-5">
                  <p className="max-w-[230px] text-xs leading-relaxed text-[#4B5563]">
                    Need an Enrolment ID? Generate one free on the official GST portal.
                  </p>
                  <a
                    href={BRAND_INFO.gstEnrolmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#14171A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#272B30]"
                  >
                    Generate Enrolment ID
                  </a>
                </div>
              </div>
            </LateScrollStaggerItem>
          </LateScrollStagger>
        </div>
      </section>

      {/* 3. OPERATIONS BAND — MATTE OBSIDIAN BLACK (#0F1114) */}
      <section className="relative overflow-hidden bg-[#0F1114] py-14 text-white md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#FF5252]/[0.06] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#FF5252]/[0.06] blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <SpringParallaxFloat offset={16} className="lg:col-span-5">
              <div className="group relative h-[320px] min-h-[320px] overflow-hidden rounded-3xl border border-white/10 bg-[#16191E] shadow-2xl sm:h-[400px] lg:h-[430px]">
                <img
                  src={IMAGE_PATHS.sellerPacking}
                  alt="Seller packing handmade products with barcode label and doorstep courier pickup"
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-[320px] w-full object-cover object-[30%_15%] opacity-100 transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </SpringParallaxFloat>

            <div className="lg:col-span-7">
              <LateScrollWidget>
                <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-[28px] lg:text-[32px]">
                  How OrgaHome Works for Sellers
                </h2>
                <p className="mt-2.5 text-[13px] leading-relaxed text-gray-300 sm:text-sm">
                  Automated KYC, 48-hour dispatch standards, doorstep courier pickup, and direct
                  bank settlements.
                </p>
              </LateScrollWidget>

              <LateScrollStagger
                staggerDelay={0.08}
                className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {OPERATIONS_CARDS.map((card) => (
                  <LateScrollStaggerItem key={card.title} className="flex">
                    <div className="group w-full rounded-2xl border border-white/10 bg-[#16191E] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25">
                      <div
                        className="mb-4 h-1 w-8 rounded-full bg-[#FF5252] transition-all duration-300 group-hover:w-14"
                        aria-hidden="true"
                      />
                      <h3 className="font-heading text-[15px] font-semibold leading-snug text-white sm:text-base">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-gray-300 sm:text-sm">
                        {card.desc}
                      </p>
                    </div>
                  </LateScrollStaggerItem>
                ))}
              </LateScrollStagger>

              <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-gray-400">
                Statutory Compliance: 0.5% Sec 52 GST TCS (0% on Enrolment ID) &amp; Income Tax TDS
                where applicable • Packaged non-perishables only (no fresh produce or medical
                claims).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SELLER INTEREST SPLIT CARD — SOFT PEACH BLUSH (#FFF4F0) */}
      <section id="seller-interest-form" className="scroll-mt-24 bg-[#FFF4F0] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <LateScrollWidget>
            <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.06)] lg:grid-cols-12">
              {/* Left Info Column */}
              <div className="flex flex-col justify-between bg-[#0F1114] p-8 text-white sm:p-10 lg:col-span-5">
                <div>
                  <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-[28px]">
                    Express Your Interest to Sell on OrgaHome
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-gray-300">
                    Share your store details and our seller onboarding desk (operated by{' '}
                    {BRAND_INFO.proprietorName}) will guide you on getting verified in the OrgaHome
                    Seller App.
                  </p>

                  <div className="mt-7 space-y-3">
                    {[
                      'Fast Mobile OTP Setup',
                      'GSTIN or Free Enrolment ID',
                      '7-Day Direct Bank Payouts',
                    ].map((label) => (
                      <div
                        key={label}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full bg-[#FF5252]"
                        />
                        <span className="font-medium text-white/95">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-gray-300">
                  <p className="font-semibold text-white">Seller Onboarding Support</p>
                  <p className="mt-1">
                    {BRAND_INFO.supportPhone} •{' '}
                    <a
                      href={`mailto:${BRAND_INFO.supportEmail}`}
                      className="text-white hover:text-[#FF5252]"
                    >
                      {BRAND_INFO.supportEmail}
                    </a>
                  </p>
                  <p className="mt-0.5 text-gray-400">{BRAND_INFO.shortSupportHours}</p>
                </div>
              </div>

              {/* Right Form Column */}
              <div className="flex flex-col justify-between bg-white p-8 sm:p-10 lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-2xl font-bold tracking-tight text-[#14171A]">
                      Seller Registration Interest
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
                      Share your store details below for onboarding guidance via SMS or email.
                    </p>
                  </div>
                  {lastSubmittedRef && (
                    <span className="inline-flex items-center rounded-full border border-[#FF5252]/25 bg-[#FFF1F2] px-3 py-1 font-mono text-[11px] font-semibold text-[#FF5252]">
                      Last submitted: {lastSubmittedRef}
                    </span>
                  )}
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="seller-name"
                          className="block text-xs font-semibold text-[#14171A]"
                        >
                          Full Name / Home Store Name *
                        </label>
                        <input
                          id="seller-name"
                          type="text"
                          disabled={isSubmitting}
                          value={form.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          aria-invalid={Boolean(errors.name) || undefined}
                          placeholder="e.g., Meera Nair / Malabar Spice Kitchen"
                          className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#14171A] outline-none transition focus:border-[#14171A] focus:bg-white focus:ring-2 focus:ring-black/5 disabled:cursor-not-allowed disabled:opacity-75 ${
                            errors.name
                              ? 'border-[#FF5252] bg-[#FFF8F8]'
                              : 'border-black/10 bg-[#F8F9FA]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1 text-[11.5px] font-medium text-[#FF5252]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="seller-mobile"
                          className="block text-xs font-semibold text-[#14171A]"
                        >
                          10-Digit Mobile Number (India) *
                        </label>
                        <input
                          id="seller-mobile"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          disabled={isSubmitting}
                          value={form.mobile}
                          onChange={(e) =>
                            updateField('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))
                          }
                          aria-invalid={Boolean(errors.mobile) || undefined}
                          placeholder="e.g., 9876543210"
                          className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#14171A] outline-none transition focus:border-[#14171A] focus:bg-white focus:ring-2 focus:ring-black/5 disabled:cursor-not-allowed disabled:opacity-75 ${
                            errors.mobile
                              ? 'border-[#FF5252] bg-[#FFF8F8]'
                              : 'border-black/10 bg-[#F8F9FA]'
                          }`}
                        />
                        {errors.mobile && (
                          <p className="mt-1 text-[11.5px] font-medium text-[#FF5252]">
                            {errors.mobile}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="seller-state"
                          className="block text-xs font-semibold text-[#14171A]"
                        >
                          State / Union Territory *
                        </label>
                        <div className="mt-1.5">
                          <CustomSelect
                            id="seller-state"
                            value={form.state}
                            onChange={(val) => updateField('state', val)}
                            options={INDIAN_STATES}
                            placeholder="Select State or Union Territory"
                            disabled={isSubmitting}
                            hasError={Boolean(errors.state)}
                          />
                        </div>
                        {errors.state && (
                          <p className="mt-1 text-[11.5px] font-medium text-[#FF5252]">
                            {errors.state}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="seller-gst"
                          className="block text-xs font-semibold text-[#14171A]"
                        >
                          Do you have a GST Registration? *
                        </label>
                        <div className="mt-1.5">
                          <CustomSelect
                            id="seller-gst"
                            value={form.hasGst}
                            onChange={(val) => updateField('hasGst', val)}
                            options={GST_REGISTRATION_OPTIONS}
                            placeholder="Select GST Registration Status"
                            disabled={isSubmitting}
                            hasError={Boolean(errors.hasGst)}
                          />
                        </div>
                        {errors.hasGst && (
                          <p className="mt-1 text-[11.5px] font-medium text-[#FF5252]">
                            {errors.hasGst}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="seller-category"
                          className="block text-xs font-semibold text-[#14171A]"
                        >
                          Primary Product Category (Non-Perishable Only) *
                        </label>
                        <div className="mt-1.5">
                          <CustomSelect
                            id="seller-category"
                            value={form.category}
                            onChange={(val) => updateField('category', val)}
                            options={CATEGORY_OPTIONS}
                            placeholder="Select Primary Product Category"
                            disabled={isSubmitting}
                            hasError={Boolean(errors.category)}
                          />
                        </div>
                        {errors.category && (
                          <p className="mt-1 text-[11.5px] font-medium text-[#FF5252]">
                            {errors.category}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    {apiError && (
                      <div
                        role="alert"
                        className="mt-5 rounded-xl border border-[#FF5252]/30 bg-[#FFF5F5] px-4 py-3 text-[12.5px] font-medium text-[#B91C1C]"
                      >
                        {apiError}
                      </div>
                    )}

                    <div className="mt-7 flex flex-col justify-between gap-4 border-t border-black/[0.06] pt-4 sm:flex-row sm:items-center">
                      <p className="text-xs text-[#6B7280]">
                        Zero fresh produce. Verified makers only.
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#14171A] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF5252] disabled:cursor-not-allowed disabled:opacity-75"
                      >
                        {isSubmitting && (
                          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                        )}
                        <span>
                          {isSubmitting
                            ? isSlowConnecting
                              ? 'Connecting to server, please wait...'
                              : 'Submitting Details...'
                            : 'Submit Seller Interest'}
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </LateScrollWidget>
        </div>
      </section>

      <SubmissionSuccessModal data={modalData} onClose={() => setModalData(null)} />
    </div>
  );
}
