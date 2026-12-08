import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { MarketplaceProduct } from '../data/marketplace';

interface ProductDetailModalProps {
  product: MarketplaceProduct | null;
  onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14171A]/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 rounded-full border border-[#E5E7EB] bg-[#F7F7F6] p-2 text-[#14171A] transition-colors hover:bg-[#E5E7EB]"
              aria-label="Close product details"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FECDD3] bg-[#FFF1F2] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5252]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5252]" aria-hidden="true" />
                {product.originState}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF9F3] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1BA672]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1BA672]" aria-hidden="true" />
                {product.sellerBadge}
              </span>
            </div>

            <h3
              id="product-modal-title"
              className="mt-4 font-heading text-xl font-extrabold text-[#14171A] sm:text-2xl"
            >
              {product.name}
            </h3>

            <p className="mt-1 text-xs font-medium text-[#6B7280]">
              Sold by <span className="font-semibold text-[#14171A]">{product.sellerName}</span> •{' '}
              {product.categoryLabel}
            </p>

            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl border border-[#E5E7EB] bg-[#F7F7F6] px-4 py-3.5">
              <div>
                <p className="text-xs text-[#6B7280]">
                  Marketplace Price (Inclusive of Applicable Taxes)
                </p>
                <p className="font-heading text-2xl font-extrabold text-[#14171A]">
                  ₹{product.priceInr.toLocaleString('en-IN')}
                </p>
              </div>
              <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-[#14171A]">
                {product.dispatchScope}
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                  Product Description
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">{product.description}</p>
              </div>

              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#14171A]">
                  Pack Specification
                </p>
                <p className="mt-1 text-xs text-[#6B7280]">{product.weightOrSpec}</p>
                <ul className="mt-3 space-y-1.5">
                  {product.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs text-[#374151]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1BA672]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F7F6] p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#14171A]">
                    Delivery Estimate
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">{product.deliveryEstimate}</p>
                </div>

                <div className="rounded-2xl border border-[#1BA672]/20 bg-[#EBF9F3] p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#14171A]">
                    Return Eligibility
                  </p>
                  <p className="mt-1 text-xs text-[#374151]">
                    {product.returnEligible
                      ? 'Eligible for 7-day return from delivery'
                      : 'Check seller return terms'}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#FECDD3] bg-[#FFF1F2] p-4">
                <p className="font-heading text-sm font-bold text-[#14171A]">
                  Order via the OrgaHome Mobile App
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#374151]">
                  Customer purchases, live Shiprocket AWB tracking, PhonePe UPI/Card checkout, Cash
                  on Delivery, and 7-day return requests are processed directly inside the OrgaHome
                  Customer Mobile App.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-3">
              <span className="text-xs font-medium text-[#6B7280]">
                Non-perishable verified listing
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#14171A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#272B30]"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
