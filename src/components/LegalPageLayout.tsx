import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PageHeader from './PageHeader';
import GrievanceCard from './GrievanceCard';
import { ScrollReveal } from './ScrollMotion';
import { BRAND_INFO } from '../data/brand';

interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  children: ReactNode;
}

const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'Refund & Return Policy', to: '/refund-and-return-policy' },
  { label: 'Shipping & Delivery Policy', to: '/shipping-policy' },
];

export default function LegalPageLayout({
  title,
  subtitle,
  breadcrumb,
  children,
}: LegalPageLayoutProps) {
  const { pathname } = useLocation();

  return (
    <div>
      <PageHeader
        title={title}
        subtitle={subtitle}
        breadcrumb={breadcrumb}
        showLegalNotice
      />

      <section className="bg-[#F6F7F8] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Sticky Left Legal Navigation & Operator Card */}
            <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <ScrollReveal className="rounded-2xl border border-black/[0.06] bg-white p-6 shadow-xs">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                  Legal &amp; Compliance Documents
                </p>
                <nav className="mt-4 space-y-1.5" aria-label="Legal Documents">
                  {LEGAL_LINKS.map((item) => {
                    const active = pathname === item.to;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                          active
                            ? 'bg-[#14171A] text-white'
                            : 'text-[#14171A] hover:bg-[#F3F4F6]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </ScrollReveal>

              <ScrollReveal
                delay={0.05}
                className="space-y-3 rounded-2xl border border-black/[0.06] bg-white p-6 shadow-xs"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF5252]">
                  Platform Operator
                </p>
                <p className="text-sm font-semibold text-[#14171A]">
                  {BRAND_INFO.ownershipStatement}
                </p>
                <div className="space-y-1.5 text-xs text-[#6B7280]">
                  <p>{BRAND_INFO.registeredAddress}</p>
                  <p>
                    <a
                      href={`mailto:${BRAND_INFO.supportEmail}`}
                      className="font-semibold text-[#14171A] hover:text-[#FF5252]"
                    >
                      {BRAND_INFO.supportEmail}
                    </a>
                  </p>
                  <p>
                    <a
                      href={BRAND_INFO.supportPhoneHref}
                      className="font-semibold text-[#14171A] hover:text-[#FF5252]"
                    >
                      {BRAND_INFO.supportPhone}
                    </a>
                  </p>
                </div>
              </ScrollReveal>
            </aside>

            {/* Legal Document Body */}
            <div className="space-y-8 lg:col-span-8">
              <article className="legal-prose rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs sm:p-10">
                {children}
              </article>

              <ScrollReveal>
                <GrievanceCard />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
