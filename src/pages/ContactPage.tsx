import { useState, type FormEvent } from 'react';
import PageHeader from '../components/PageHeader';
import GrievanceCard from '../components/GrievanceCard';
import { ScrollReveal } from '../components/ScrollMotion';
import { BRAND_INFO } from '../data/brand';

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    email: '',
    phone: '',
    topic: 'Buyer Order / Return Support',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${BRAND_INFO.supportEmail}?subject=${encodeURIComponent(
    `[OrgaHome Support] ${form.topic} — ${form.fullName}`
  )}&body=${encodeURIComponent(
    `Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone || 'Not provided'}\nTopic: ${form.topic}\n\nMessage:\n${form.message}`
  )}`;

  return (
    <div>
      <PageHeader
        title="We're Here to Help."
        subtitle="Transparent support details for shoppers, independent sellers, payment compliance partners, and statutory inquiries across India."
        breadcrumb="Contact Us"
      />

      <section className="bg-[#FBF5EC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {/* Plain-Text Typographic Business Information Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <ScrollReveal className="flex">
              <div className="w-full rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF5252]">
                  Registered Proprietor
                </p>
                <p className="mt-3 font-heading text-base font-bold text-[#14171A]">
                  Vikas Chendhrathil (OrgaHome)
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#6B7280]">
                  {BRAND_INFO.ownershipStatement}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.05} className="flex">
              <div className="w-full rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF5252]">
                  Registered Address
                </p>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-[#14171A]">
                  {BRAND_INFO.registeredAddress}
                </p>
                <p className="mt-2 text-xs font-medium text-[#1BA672]">{BRAND_INFO.supportHours}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="flex md:col-span-2 lg:col-span-1">
              <div className="w-full rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF5252]">
                  Support Desk
                </p>
                <div className="mt-3 space-y-2.5">
                  <div>
                    <p className="text-xs text-[#6B7280]">Support Email</p>
                    <a
                      href={`mailto:${BRAND_INFO.supportEmail}`}
                      className="font-heading text-sm font-bold text-[#14171A] hover:text-[#FF5252] break-all"
                    >
                      {BRAND_INFO.supportEmail}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280]">Support Phone</p>
                    <a
                      href={BRAND_INFO.supportPhoneHref}
                      className="font-heading text-sm font-bold text-[#14171A] hover:text-[#FF5252]"
                    >
                      {BRAND_INFO.supportPhone}
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Grievance Redressal Card + Support Form */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <ScrollReveal className="space-y-6 lg:col-span-5">
              <GrievanceCard />

              <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                  Response Standards
                </p>
                <h3 className="mt-2 font-heading text-base font-semibold text-[#14171A]">
                  Support Hours &amp; Escalation
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#6B7280]">
                  Our buyer and seller support desk operates{' '}
                  <strong>{BRAND_INFO.supportHours}</strong>. Account deletion requests, return
                  disputes, and statutory grievances are tracked with priority reference numbers.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.05} className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-[#14171A]">
                  Send a Support Message
                </h2>
                <p className="mt-1.5 text-[13px] text-[#6B7280] sm:text-sm">
                  Reach out for order inquiries, seller onboarding guidance, account deletion, or
                  compliance requests.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-2xl border border-[#1BA672]/30 bg-[#EBF9F3] p-6">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1BA672]">
                      Support Request Prepared
                    </p>
                    <h3 className="mt-1 font-heading text-base font-bold text-[#14171A]">
                      Ready to Send for {form.fullName}
                    </h3>
                    <p className="mt-2 text-sm text-[#374151]">
                      Your message regarding <strong>{form.topic}</strong> has been validated.
                      Click below to dispatch it directly to{' '}
                      <a
                        href={`mailto:${BRAND_INFO.supportEmail}`}
                        className="font-semibold underline"
                      >
                        {BRAND_INFO.supportEmail}
                      </a>
                      , or call us at {BRAND_INFO.supportPhone} during support hours.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center rounded-full bg-[#14171A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#272B30]"
                      >
                        Open Email to Send
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="rounded-full border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-semibold text-[#14171A] hover:bg-[#FBF5EC]"
                      >
                        Write Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Your full name"
                          className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FBF5EC]/50 px-4 py-2.5 text-sm text-[#14171A] focus:border-[#14171A] focus:bg-white focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs font-medium text-[#FF5252]">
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
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FBF5EC]/50 px-4 py-2.5 text-sm text-[#14171A] focus:border-[#14171A] focus:bg-white focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs font-medium text-[#FF5252]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-[#14171A]"
                        >
                          Mobile Number (Optional)
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FBF5EC]/50 px-4 py-2.5 text-sm text-[#14171A] focus:border-[#14171A] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="block text-xs font-semibold text-[#14171A]"
                        >
                          Inquiry Topic
                        </label>
                        <select
                          id="contact-topic"
                          value={form.topic}
                          onChange={(e) => setForm({ ...form, topic: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FBF5EC]/50 px-4 py-2.5 text-sm text-[#14171A] focus:border-[#14171A] focus:bg-white focus:outline-none"
                        >
                          <option value="Buyer Order / Return Support">
                            Buyer Order / Return Support
                          </option>
                          <option value="Seller Onboarding & KYC">
                            Seller Onboarding &amp; KYC
                          </option>
                          <option value="Payment / Settlement Inquiry">
                            Payment / Settlement Inquiry
                          </option>
                          <option value="Account & Data Deletion Request">
                            Account &amp; Data Deletion Request
                          </option>
                          <option value="Grievance Redressal">Grievance Redressal</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#14171A]"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Include your Order ID, Seller Store Name, or specific question..."
                        className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FBF5EC]/50 px-4 py-2.5 text-sm text-[#14171A] focus:border-[#14171A] focus:bg-white focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-medium text-[#FF5252]">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="rounded-full bg-[#14171A] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#272B30]"
                      >
                        Submit Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
