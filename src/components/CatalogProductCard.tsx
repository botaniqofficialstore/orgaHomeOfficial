import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { calcDiscountPercent, type CatalogProduct } from '../data/products';

interface CatalogProductCardProps {
  product: CatalogProduct;
  onOpenDetails: (product: CatalogProduct, variantIndex: number, imageIndex: number) => void;
}

export default function CatalogProductCard({ product, onOpenDetails }: CatalogProductCardProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const discountPercent = calcDiscountPercent(activeVariant.mrp, activeVariant.price);
  const activeImageSrc = product.images[activeImageIdx] ?? product.images[0];

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-[20px] border border-black/[0.07] bg-white shadow-[0_4px_18px_rgba(0,0,0,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(15,17,20,0.09)]">
      {/* Full-Bleed Edge-to-Edge Product Photo Box With Interactive Multi-Image Switcher */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenDetails(product, selectedVariantIdx, activeImageIdx)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onOpenDetails(product, selectedVariantIdx, activeImageIdx);
          }
        }}
        aria-label={`View details and photos for ${product.name}`}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F5F4F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5252]"
      >
        <img
          src={activeImageSrc}
          alt={product.name}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/30 via-black/10 to-transparent"
        />

        {/* Top-Left Coral Discount Badge */}
        {discountPercent > 0 && (
          <span className="absolute top-3 left-3 z-10 rounded-md bg-[#FF5252] px-2.5 py-0.5 text-[10.5px] font-bold text-white shadow-sm">
            {discountPercent}% OFF
          </span>
        )}

        {/* Top-Right Glass Category Pill */}
        <span className="absolute top-3 right-3 z-10 rounded-full bg-[#0F1114]/75 px-2.5 py-0.5 text-[10.5px] font-medium text-white backdrop-blur-md">
          {product.category}
        </span>

        {/* Bottom-Center Multi-Image Indicator Dots */}
        {product.images.length > 1 && (
          <div
            className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#0F1114]/55 px-2 py-1 backdrop-blur-md sm:group-hover:hidden"
            aria-label="Product photo switcher"
          >
            {product.images.map((imgSrc, idx) => {
              const isSelected = idx === activeImageIdx;
              return (
                <button
                  key={imgSrc}
                  type="button"
                  onMouseEnter={() => setActiveImageIdx(idx)}
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveImageIdx(idx);
                  }}
                  aria-label={`View photo ${idx + 1} of ${product.images.length}`}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    isSelected ? 'w-3.5 bg-[#FF5252]' : 'w-1.5 bg-white/75 hover:bg-white'
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Quick Hover Thumbnail Strip Preview on Desktop */}
        {product.images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1 rounded-xl border border-white/20 bg-[#0F1114]/70 p-1 shadow-md backdrop-blur-md sm:group-hover:flex">
            {product.images.map((imgSrc, idx) => {
              const isSelected = idx === activeImageIdx;
              return (
                <button
                  key={imgSrc}
                  type="button"
                  onMouseEnter={() => setActiveImageIdx(idx)}
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveImageIdx(idx);
                  }}
                  aria-label={`Preview angle ${idx + 1} of ${product.name}`}
                  className={`h-6 w-6 overflow-hidden rounded-md border transition-transform duration-150 hover:scale-105 ${
                    isSelected
                      ? 'border-[#FF5252] ring-1 ring-[#FF5252]'
                      : 'border-white/25 opacity-85 hover:opacity-100'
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
        )}
      </div>

      {/* Neat Uniform Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[10.5px] font-bold uppercase tracking-wider text-[#6B7280]">
              {product.brand}
            </span>
            <span className="truncate text-[10.5px] text-[#9CA3AF]">{product.subCategory}</span>
          </div>

          <h3 className="mt-1.5 line-clamp-2 min-h-[40px] font-heading text-[14.5px] font-bold leading-snug text-[#14171A]">
            {product.name}
          </h3>

          {/* Interactive Variant Selector Row */}
          <div className="mt-2.5 flex min-h-[28px] flex-wrap items-center gap-1.5">
            {product.variants.length > 1 ? (
              product.variants.map((variant, idx) => {
                const isSelected = idx === selectedVariantIdx;
                return (
                  <button
                    key={variant.sku}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    aria-pressed={isSelected}
                    className={`rounded-md border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                      isSelected
                        ? 'border-[#14171A] bg-[#14171A] text-white'
                        : 'border-black/10 bg-[#F7F6F3] text-[#374151] hover:border-black/30 hover:bg-white'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })
            ) : (
              <span className="inline-block rounded-md border border-black/[0.08] bg-[#F7F6F3] px-2.5 py-0.5 text-[11px] font-medium text-[#374151]">
                {activeVariant.label}
              </span>
            )}
          </div>
        </div>

        {/* Footer Price & Action Bar */}
        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-black/[0.06] pt-3">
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
                <span className="font-heading text-[16px] font-extrabold text-[#14171A]">
                  ₹{activeVariant.price.toLocaleString('en-IN')}
                </span>
                {activeVariant.mrp > activeVariant.price && (
                  <span className="ml-1.5 text-[11.5px] text-[#9CA3AF] line-through">
                    ₹{activeVariant.mrp.toLocaleString('en-IN')}
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
            <span className="block text-[10.5px] text-[#9CA3AF]">Incl. taxes</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenDetails(product, selectedVariantIdx, activeImageIdx)}
            className="shrink-0 whitespace-nowrap rounded-lg border border-[#FF5252]/70 bg-[#FFF5F5] px-3.5 py-1.5 text-[12px] font-semibold text-[#FF5252] transition-colors hover:bg-[#FF5252] hover:text-white"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}
