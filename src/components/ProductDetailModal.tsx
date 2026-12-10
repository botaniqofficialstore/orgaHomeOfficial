import { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { calcDiscountPercent, type CatalogProduct } from '../data/products';

interface ProductDetailModalProps {
  product: CatalogProduct | null;
  initialVariantIndex?: number;
  initialImageIndex?: number;
  onClose: () => void;
}

export default function ProductDetailModal({
  product,
  initialVariantIndex = 0,
  initialImageIndex = 0,
  onClose,
}: ProductDetailModalProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(initialVariantIndex);
  const [activeImageIdx, setActiveImageIdx] = useState(initialImageIndex);

  useEffect(() => {
    if (!product) return;
    setSelectedVariantIdx(
      initialVariantIndex >= 0 && initialVariantIndex < product.variants.length
        ? initialVariantIndex
        : 0
    );
    setActiveImageIdx(
      initialImageIndex >= 0 && initialImageIndex < product.images.length ? initialImageIndex : 0
    );
  }, [product, initialVariantIndex, initialImageIndex]);

  useEffect(() => {
    if (!product) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  const activeVariant =
    product?.variants[selectedVariantIdx] ?? product?.variants[0] ?? null;
  const discountPercent = activeVariant
    ? calcDiscountPercent(activeVariant.mrp, activeVariant.price)
    : 0;
  const activeImageSrc =
    product?.images[activeImageIdx] ?? product?.images[0] ?? '';

  return (
    <AnimatePresence>
      {product && activeVariant && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(event) => event.stopPropagation()}
            className="relative grid max-h-[86vh] w-full max-w-[840px] grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_32px_80px_rgba(0,0,0,0.32)] md:grid-cols-12"
          >
            {/* Floating Corner Close Button (Fixed Outside Scrolling Area) */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F3F4F6] text-[#14171A] transition-colors hover:bg-[#14171A] hover:text-white"
              aria-label="Close product details"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Column: Fixed Gallery + Interactive Thumbnail Strip + Compact Trust Pills */}
            <div className="flex flex-col justify-between gap-3.5 bg-[#F7F6F3] p-5 md:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F5F4F0] shadow-sm">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activeImageSrc}
                    src={activeImageSrc}
                    alt={`${product.name} angle ${activeImageIdx + 1}`}
                    decoding="async"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>

                {discountPercent > 0 && (
                  <span className="absolute top-3 left-3 rounded-lg bg-[#FF5252] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Clickable Multi-Image Thumbnail Strip */}
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((imgSrc, idx) => {
                  const isSelected = idx === activeImageIdx;
                  return (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`Select photo ${idx + 1} of ${product.name}`}
                      className={`aspect-square overflow-hidden rounded-xl border-2 bg-white transition-all ${
                        isSelected
                          ? 'scale-[1.03] border-[#FF5252] shadow-xs'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Bottom Compact Trust Pills (Eliminates Empty Left Void) */}
              <div className="flex items-center justify-center gap-2 pt-0.5 text-[11px] font-medium text-[#4B5563]">
                <span className="rounded-full border border-black/[0.06] bg-white px-2.5 py-1">
                  Non-Perishable
                </span>
                <span aria-hidden="true">•</span>
                <span className="rounded-full border border-black/[0.06] bg-white px-2.5 py-1">
                  {product.returnPolicy}
                </span>
              </div>
            </div>

            {/* Right Column: Scrollable Specs, Variant Selector & Showcase Compliance Notice */}
            <div className="flex max-h-[86vh] flex-col justify-between gap-4 overflow-y-auto p-6 sm:p-7 md:col-span-7">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5252]">
                  {product.brand}
                </p>
                <p className="mt-0.5 text-xs text-[#6B7280]">
                  {product.category} • {product.subCategory}
                </p>

                <h3
                  id="product-modal-title"
                  className="mt-1.5 pr-8 font-heading text-xl font-bold leading-snug text-[#14171A] sm:text-[22px]"
                >
                  {product.name}
                </h3>

                {/* Variant Selector With Animated Active Indicator */}
                {product.variants.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                      Select Pack / Size
                    </p>
                    <LayoutGroup id="modal-variant-selector">
                      <div className="mt-2 flex flex-wrap gap-2">
                        {product.variants.map((variant, idx) => {
                          const isSelected = idx === selectedVariantIdx;
                          return (
                            <button
                              key={variant.sku}
                              type="button"
                              onClick={() => setSelectedVariantIdx(idx)}
                              aria-pressed={isSelected}
                              className={`relative rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                isSelected
                                  ? 'border-[#14171A] text-white'
                                  : 'border-black/10 bg-[#F7F6F3] text-[#374151] hover:border-black/25 hover:bg-white'
                              }`}
                            >
                              {isSelected && (
                                <motion.span
                                  layoutId="modalVariantPill"
                                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                  className="absolute inset-0 rounded-[10px] bg-[#14171A]"
                                />
                              )}
                              <span className="relative z-10">{variant.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </LayoutGroup>
                  </div>
                )}

                {/* Sleek Price Bar With Flip Animation & SKU */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/[0.06] bg-[#F8F9FA] px-4 py-3">
                  <div>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeVariant.sku}
                        initial={{ y: 6, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -6, opacity: 0 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        className="flex items-baseline"
                      >
                        <span className="font-heading text-2xl font-extrabold text-[#14171A]">
                          ₹{activeVariant.price.toLocaleString('en-IN')}
                        </span>
                        {activeVariant.mrp > activeVariant.price && (
                          <span className="ml-2 text-sm text-[#9CA3AF] line-through">
                            ₹{activeVariant.mrp.toLocaleString('en-IN')}
                          </span>
                        )}
                      </motion.div>
                    </AnimatePresence>
                    <p className="text-[11px] text-[#6B7280]">Inclusive of {product.gstRate}</p>
                  </div>

                  <span className="rounded-lg border border-black/[0.08] bg-white px-2.5 py-1 font-mono text-[11px] text-[#4B5563]">
                    SKU: {activeVariant.sku}
                  </span>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-[#4B5563]">
                  {product.description}
                </p>

                {/* Deduplicated Key Details Card */}
                <div className="mt-4 space-y-2.5 rounded-2xl border border-black/[0.07] p-4">
                  <p className="text-xs text-[#4B5563]">
                    <strong className="text-[#14171A]">Origin:</strong> {product.originMaker}
                  </p>
                  <ul className="space-y-1.5 border-t border-black/[0.06] pt-2.5">
                    {product.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#374151]"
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
              </div>

              {/* Bottom Showcase Notice */}
              <div className="rounded-xl bg-[#0F1114] px-4 py-3 text-[12px] leading-snug text-white/90">
                Showcase preview — Live ordering &amp; checkout are available exclusively inside the
                OrgaHome Customer App.
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
