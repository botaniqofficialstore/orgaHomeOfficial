import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';
import { BRAND_INFO } from '../data/brand';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#121417] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Ownership */}
          <div className="space-y-4">
            <Link to="/" className="inline-block focus:outline-none">
              <BrandMark darkBackground size="md" />
            </Link>
            <p className="text-[13px] leading-relaxed text-gray-300">
              India&apos;s multi-vendor marketplace connecting verified home-based makers, women
              entrepreneurs, and regional artisans with households across India.
            </p>
            <div className="rounded-2xl border border-white/10 bg-[#16191E] px-4 py-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF7A7A]">
                Platform Operator
              </p>
              <p className="mt-1 text-xs font-medium text-white">
                {BRAND_INFO.ownershipStatement}
              </p>
            </div>
          </div>

          {/* Column 2: Marketplace */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-gray-400">
              Marketplace
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-gray-200">
              <li>
                <Link to="/" className="transition-colors hover:text-[#FF5252]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#categories" className="transition-colors hover:text-[#FF5252]">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/sell" className="transition-colors hover:text-[#FF5252]">
                  Sell on OrgaHome
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#FF5252]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#FF5252]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Policies */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-gray-400">
              Legal &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-gray-200">
              <li>
                <Link to="/privacy-policy" className="transition-colors hover:text-[#FF5252]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="transition-colors hover:text-[#FF5252]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/refund-and-return-policy"
                  className="transition-colors hover:text-[#FF5252]"
                >
                  Refund &amp; Return Policy
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="transition-colors hover:text-[#FF5252]">
                  Shipping Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Address */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-gray-400">
              Contact &amp; Address
            </h3>
            <div className="mt-4 space-y-3 text-[13px] text-gray-300">
              <p className="leading-relaxed">{BRAND_INFO.shortAddress}</p>
              <p>
                <a
                  href={`mailto:${BRAND_INFO.supportEmail}`}
                  className="text-white transition-colors hover:text-[#FF5252] break-all"
                >
                  {BRAND_INFO.supportEmail}
                </a>
              </p>
              <p>
                <a
                  href={BRAND_INFO.supportPhoneHref}
                  className="text-white transition-colors hover:text-[#FF5252]"
                >
                  {BRAND_INFO.supportPhone}
                </a>
              </p>
              <p className="text-xs text-gray-400">{BRAND_INFO.shortSupportHours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-gray-400 sm:flex-row sm:items-center">
          <p>{BRAND_INFO.copyright}</p>
          <p>
            Proprietor: <span className="text-gray-200">{BRAND_INFO.proprietorName}</span> •
            Multi-Vendor Indian E-Commerce Marketplace
          </p>
        </div>
      </div>
    </footer>
  );
}
