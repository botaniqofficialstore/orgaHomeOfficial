import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import CustomSelect from '../components/CustomSelect';
import ParallaxBanner from '../components/ParallaxBanner';
import { SCROLL_EASE } from '../components/ScrollMotion';
import { LateScrollWidget } from '../components/LateScrollMotion';
import SubmissionSuccessModal, {
  type SubmissionSuccessData,
} from '../components/SubmissionSuccessModal';
import { BRAND_INFO, IMAGE_PATHS } from '../data/brand';
import { submitSupportInquiry, wakeUpBackend } from '../services/publicFormApi';

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

const TOPIC_OPTIONS = [
  'Buyer Order / Return Support',
  'Seller Onboarding & KYC',
  'Account Deletion Request',
  'Statutory / Compliance Inquiry',
  'General Inquiry',
] as const;

const INITIAL_CONTACT_FORM: ContactFormState = {
  fullName: '',
  email: '',
  phone: '',
  topic: TOPIC_OPTIONS[0],
  message: '',
};

const HERO_CONTACT_CARDS = [
  {
    title: 'orgahomesupport@gmail.com',
    subtext: 'Official Support & Compliance Desk',
  },
  {
    title: '+91 73060 45755',
    subtext: 'Direct Seller & Buyer Helpline',
  },
  {
    title: 'Mon – Sat, 10 AM – 6 PM IST',
    subtext: 'Priority Escalation Support',
  },
];

export default function ContactPage() {
  const heroRef = useRef<HTMLElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const slowTimerRef = useRef<number | null>(null);

  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSlowConnecting, setIsSlowConnecting] = useState(false);
  const [modalData, setModalData] = useState<SubmissionSuccessData | null>(null);
  const [lastSubmittedRef, setLastSubmittedRef] = useState('');
  const [apiError, setApiError] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    wakeUpBackend();
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (slowTimerRef.current !== null) {
        window.clearTimeout(slowTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
    } catch {
      // Clipboard API may be restricted on insecure origins; ignore silently.
    }
    setCopiedField(field);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const scrollToForm = () => {
    const el = document.getElementById('contact-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const updateField = <K extends keyof ContactFormState>(field: K, value: ContactFormState[K]) => {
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
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    let firstInvalidId: string | null = null;

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
      firstInvalidId ??= 'contact-name';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
      firstInvalidId ??= 'contact-email';
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length > 0 && !/^[6-9]\d{9}$/.test(phoneDigits)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number or leave blank.';
      firstInvalidId ??= 'contact-phone';
    }

    if (!form.topic) {
      nextErrors.topic = 'Please select an inquiry topic.';
      firstInvalidId ??= 'contact-topic';
    }

    if (form.message.trim().length < 15) {
      nextErrors.message = 'Please provide at least 15 characters so our team can assist you.';
      firstInvalidId ??= 'contact-message';
    }

    setErrors(nextErrors);
    if (firstInvalidId) {
      document.getElementById(firstInvalidId)?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting || !validate()) return;

    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const cleanedPhone = form.phone.replace(/\D/g, '');
    const selectedTopic = form.topic;
    const trimmedMessage = form.message.trim();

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
      const response = await submitSupportInquiry({
        name: trimmedName,
        email: trimmedEmail,
        phone: cleanedPhone,
        topic: selectedTopic,
        message: trimmedMessage,
      });
      setLastSubmittedRef(response.referenceId);
      setModalData({
        referenceId: response.referenceId,
        microTag: 'SUPPORT & COMPLIANCE DESK',
        title: 'Support Inquiry Received',
        details: [
          { label: 'Name', value: trimmedName },
          { label: 'Email', value: trimmedEmail },
          { label: 'Topic', value: selectedTopic },
        ],
      });
      setForm(INITIAL_CONTACT_FORM);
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

  return (
    <div>
      {/* 1. FULL-VIEWPORT CONTACT HERO USING /images/contact.webp */}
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
            src={IMAGE_PATHS.contact}
            alt="OrgaHome dedicated customer and seller support desk"
            className="h-full w-full object-cover object-[55%_20%]"
            isTopHero
            priority
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0F1114]/72 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0F1114] lg:via-[#0F1114]/92 lg:via-[32%] lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1114]/85 via-transparent to-transparent"
        />

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pt-10 pb-16 lg:px-8 lg:pb-24">
          <div className="max-w-[460px]">
            <motion.h1
              initial={{ y: 16, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0, ease: SCROLL_EASE }}
              className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
            >
              <span className="block">Direct Support</span>
              <span className="block text-[#FF5252]">You Can Trust.</span>
            </motion.h1>

            <motion.p
              initial={{ y: 16, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.07, ease: SCROLL_EASE }}
              className="mt-3.5 max-w-[440px] text-[13px] font-normal leading-[1.6] text-white/75 sm:text-[13.5px]"
            >
              Transparent support details for shoppers, independent home-based sellers, payment
              compliance partners, and statutory inquiries across India.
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
                Send a Message
              </button>
              <a
                href={BRAND_INFO.supportPhoneHref}
                className="rounded-full border border-white/25 bg-white/12 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                Call {BRAND_INFO.supportPhone}
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom 3-Column Frosted Highlight Dock */}
        <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-6 pb-4 sm:pb-5 lg:px-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {HERO_CONTACT_CARDS.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ y: 16, opacity: 1 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.21 + idx * 0.07, ease: SCROLL_EASE }}
                className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.12] bg-white/[0.07] px-4 py-3.5 text-center backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.11]"
              >
                <p className="text-[13.5px] font-semibold leading-snug text-white">{card.title}</p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-white/60">{card.subtext}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OPTIMIZED WARM SANDSTONE CONTENT SECTION */}
      <section className="bg-[#FBF5EC] py-14 md:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-6 lg:px-10">
          {/* A. Unified 3-Column Business Identity Bar */}
          <LateScrollWidget>
            <div className="grid grid-cols-1 divide-y divide-black/[0.07] overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-[0_6px_28px_rgba(0,0,0,0.035)] md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="p-6 sm:p-7">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#FF5252]">
                  REGISTERED PROPRIETOR
                </p>
                <p className="mt-2 font-heading text-[15.5px] font-bold text-[#14171A]">
                  Vikas Chendhrathil (OrgaHome)
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#6B7280]">
                  {BRAND_INFO.ownershipStatement}
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#FF5252]">
                  REGISTERED ADDRESS
                </p>
                <p className="mt-2 text-[15px] font-semibold leading-snug text-[#14171A]">
                  {BRAND_INFO.registeredAddress}
                </p>
                <p className="mt-1.5 text-[12.5px] text-[#6B7280]">
                  Headquarters &amp; Statutory Correspondence
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#FF5252]">
                  DIRECT SUPPORT DESK
                </p>
                <div className="mt-2 space-y-1">
                  <a
                    href={`mailto:${BRAND_INFO.supportEmail}`}
                    className="block font-heading text-[14.5px] font-semibold break-all text-[#14171A] transition-colors hover:text-[#FF5252]"
                  >
                    {BRAND_INFO.supportEmail}
                  </a>
                  <a
                    href={BRAND_INFO.supportPhoneHref}
                    className="block font-heading text-[14.5px] font-semibold text-[#14171A] transition-colors hover:text-[#FF5252]"
                  >
                    {BRAND_INFO.supportPhone}
                  </a>
                </div>
                <p className="mt-1.5 text-[12.5px] text-[#6B7280]">{BRAND_INFO.supportHours}</p>
              </div>
            </div>
          </LateScrollWidget>

          {/* B. Symmetrical 12-Column Split Card (Executive Grievance Dossier + Support Form) */}
          <LateScrollWidget delay={0.08}>
            <div
              id="contact-form"
              className="grid scroll-mt-24 grid-cols-1 overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.06)] lg:grid-cols-12"
            >
              {/* Left Column: Clean Architectural Grievance Redressal Officer Module */}
              <div className="flex flex-col justify-between bg-[#0F1114] p-8 text-white sm:p-10 lg:col-span-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF7A7A]">
                    STATUTORY COMPLIANCE • INDIA
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white">
                    Grievance Redressal Officer
                  </h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-white/65">
                    Appointed under the Consumer Protection (E-Commerce) Rules, 2020 and Information
                    Technology Rules.
                  </p>

                  <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    <div className="py-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-white/45">
                        Officer &amp; Designation
                      </p>
                      <p className="mt-1 text-[14px] font-semibold text-white">
                        {BRAND_INFO.grievanceOfficer.name} —{' '}
                        {BRAND_INFO.grievanceOfficer.designation}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 py-3.5">
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-white/45">
                          Grievance Email
                        </p>
                        <a
                          href={`mailto:${BRAND_INFO.grievanceOfficer.email}`}
                          className="mt-0.5 block truncate text-[13.5px] font-medium text-white transition-colors hover:text-[#FF7A7A]"
                        >
                          {BRAND_INFO.grievanceOfficer.email}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', BRAND_INFO.grievanceOfficer.email)}
                        className="shrink-0 cursor-pointer rounded-md bg-white/[0.07] px-2.5 py-1 text-[11px] text-white/70 transition hover:bg-white/[0.14] hover:text-white"
                      >
                        {copiedField === 'email' ? 'Copied' : 'Copy'}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 py-3.5">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-white/45">
                          Direct Helpline
                        </p>
                        <a
                          href={BRAND_INFO.supportPhoneHref}
                          className="mt-0.5 block text-[13.5px] font-medium text-white transition-colors hover:text-[#FF7A7A]"
                        >
                          {BRAND_INFO.grievanceOfficer.phone}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('phone', BRAND_INFO.grievanceOfficer.phone)}
                        className="shrink-0 cursor-pointer rounded-md bg-white/[0.07] px-2.5 py-1 text-[11px] text-white/70 transition hover:bg-white/[0.14] hover:text-white"
                      >
                        {copiedField === 'phone' ? 'Copied' : 'Copy'}
                      </button>
                    </div>

                    <div className="py-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-white/45">
                        Registered Office
                      </p>
                      <p className="mt-1 text-[13px] leading-snug text-white/90">
                        {BRAND_INFO.grievanceOfficer.address}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#FF7A7A]">
                    RESOLUTION STANDARDS
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/75">
                    Grievances are acknowledged within 48 hours and resolved within 30 days. Account
                    deletion requests and compliance inquiries are tracked with priority reference
                    numbers.
                  </p>
                </div>
              </div>

              {/* Right Column: Clean White Support Form */}
              <div className="flex flex-col justify-between bg-white p-8 sm:p-10 lg:col-span-7">
                <div className="flex flex-1 flex-col">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-heading text-2xl font-bold tracking-tight text-[#14171A]">
                        Send a Support Message
                      </h2>
                      <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
                        Reach out for order inquiries, seller onboarding guidance, account deletion,
                        or compliance requests.
                      </p>
                    </div>
                    {lastSubmittedRef && (
                      <span className="inline-flex items-center rounded-full border border-[#FF5252]/25 bg-[#FFF1F2] px-3 py-1 font-mono text-[11px] font-semibold text-[#FF5252]">
                        Last submitted: {lastSubmittedRef}
                      </span>
                    )}
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 flex flex-1 flex-col justify-between"
                  >
                    <div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold text-[#14171A]"
                          >
                            Full Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            disabled={isSubmitting}
                            value={form.fullName}
                            onChange={(e) => updateField('fullName', e.target.value)}
                            aria-invalid={Boolean(errors.fullName) || undefined}
                            placeholder="Your full name"
                            className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#14171A] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#14171A] focus:bg-white focus:ring-2 focus:ring-black/5 disabled:cursor-not-allowed disabled:opacity-75 ${errors.fullName
                                ? 'border-[#FF5252] bg-[#FFF8F8]'
                                : 'border-black/10 bg-[#F8F9FA]'
                              }`}
                          />
                          {errors.fullName && (
                            <p className="mt-1 text-[11.5px] font-medium text-[#FF5252]">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold text-[#14171A]"
                          >
                            Email Address *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            disabled={isSubmitting}
                            value={form.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            aria-invalid={Boolean(errors.email) || undefined}
                            placeholder="you@example.com"
                            className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#14171A] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#14171A] focus:bg-white focus:ring-2 focus:ring-black/5 disabled:cursor-not-allowed disabled:opacity-75 ${errors.email
                                ? 'border-[#FF5252] bg-[#FFF8F8]'
                                : 'border-black/10 bg-[#F8F9FA]'
                              }`}
                          />
                          {errors.email && (
                            <p className="mt-1 text-[11.5px] font-medium text-[#FF5252]">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-xs font-semibold text-[#14171A]"
                          >
                            Mobile Number
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            disabled={isSubmitting}
                            value={form.phone}
                            onChange={(e) =>
                              updateField(
                                'phone',
                                e.target.value.replace(/\D/g, '').slice(0, 10)
                              )
                            }
                            aria-invalid={Boolean(errors.phone) || undefined}
                            placeholder="e.g., 9876543210"
                            className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#14171A] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#14171A] focus:bg-white focus:ring-2 focus:ring-black/5 disabled:cursor-not-allowed disabled:opacity-75 ${errors.phone
                                ? 'border-[#FF5252] bg-[#FFF8F8]'
                                : 'border-black/10 bg-[#F8F9FA]'
                              }`}
                          />
                          {errors.phone && (
                            <p className="mt-1 text-[11.5px] font-medium text-[#FF5252]">
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-topic"
                            className="block text-xs font-semibold text-[#14171A]"
                          >
                            Inquiry Topic
                          </label>
                          <div className="mt-1.5">
                            <CustomSelect
                              id="contact-topic"
                              value={form.topic}
                              onChange={(val) => updateField('topic', val)}
                              options={TOPIC_OPTIONS}
                              placeholder="Select an inquiry topic"
                              disabled={isSubmitting}
                              hasError={Boolean(errors.topic)}
                            />
                          </div>
                          {errors.topic && (
                            <p className="mt-1 text-[11.5px] font-medium text-[#FF5252]">
                              {errors.topic}
                            </p>
                          )}
                        </div>

                        <div className="sm:col-span-2">
                          <div className="flex items-end justify-between gap-2">
                            <label
                              htmlFor="contact-message"
                              className="block text-xs font-semibold text-[#14171A]"
                            >
                              Message *
                            </label>
                            <span className="text-[11px] font-medium text-[#9CA3AF]">
                              {form.message.length} / 500
                            </span>
                          </div>
                          <textarea
                            id="contact-message"
                            rows={4}
                            maxLength={500}
                            disabled={isSubmitting}
                            value={form.message}
                            onChange={(e) => updateField('message', e.target.value)}
                            aria-invalid={Boolean(errors.message) || undefined}
                            placeholder="Include your Order ID, Seller Store Name, or specific question..."
                            className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#14171A] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#14171A] focus:bg-white focus:ring-2 focus:ring-black/5 disabled:cursor-not-allowed disabled:opacity-75 ${errors.message
                                ? 'border-[#FF5252] bg-[#FFF8F8]'
                                : 'border-black/10 bg-[#F8F9FA]'
                              }`}
                          />
                          {errors.message && (
                            <p className="mt-1 text-[11.5px] font-medium text-[#FF5252]">
                              {errors.message}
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

                      <div className="mt-6 flex flex-col justify-between gap-4 border-t border-black/[0.06] pt-4 sm:flex-row sm:items-center">
                        <p className="text-xs text-[#6B7280]">
                          Support desk hours: Mon–Sat, 10:00 AM – 6:00 PM IST.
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
                                : 'Sending Message...'
                              : 'Submit Inquiry'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </LateScrollWidget>
        </div>
      </section>

      <SubmissionSuccessModal data={modalData} onClose={() => setModalData(null)} />
    </div>
  );
}
