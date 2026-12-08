import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BRAND_INFO } from '../data/brand';
import { SCROLL_EASE } from './ScrollMotion';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  showLegalNotice?: boolean;
}

export default function PageHeader({
  title,
  subtitle,
  breadcrumb,
  showLegalNotice = false,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#0F1114] text-white">
      {/* Subtle Radial Warm Coral Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#FF5252]/[0.06] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <motion.div
          initial={{ y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, ease: SCROLL_EASE }}
          className="max-w-2xl"
        >
          <div className="mb-3.5 flex flex-wrap items-center gap-2 text-xs text-gray-400">
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-white">{breadcrumb}</span>
          </div>

          <h1
            className={
              showLegalNotice
                ? 'font-heading text-2xl font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-3xl'
                : 'font-heading text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]'
            }
          >
            {title}
          </h1>

          <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-gray-300 sm:text-[15px]">
            {subtitle}
          </p>

          {showLegalNotice && (
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-white/10 bg-[#16191E] px-4 py-3 text-xs text-gray-200">
              <span>
                <strong className="text-white">Operator:</strong> {BRAND_INFO.ownershipStatement}
              </span>
              <span>
                <strong className="text-white">Effective Date:</strong> {BRAND_INFO.effectiveDate}
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
