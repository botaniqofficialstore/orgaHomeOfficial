export type CatalogFilterCategory =
  | 'All'
  | 'Kitchen & Dining'
  | 'Ayurvedic'
  | 'Groceries'
  | 'Fashion'
  | 'Personal Care';

export interface ProductVariant {
  label: string;
  mrp: number;
  price: number;
  sku: string;
}

export interface CatalogProduct {
  id: string;
  name: string;
  brand: string;
  category: Exclude<CatalogFilterCategory, 'All'>;
  subCategory: string;
  originMaker: string;
  specs: string;
  highlights: string[];
  description: string;
  variants: ProductVariant[];
  returnPolicy: string;
  gstRate: string;
  nonPerishable: boolean;
  images: string[];
}

export const CATALOG_FILTERS: CatalogFilterCategory[] = [
  'All',
  'Kitchen & Dining',
  'Ayurvedic',
  'Groceries',
  'Fashion',
  'Personal Care',
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'hand-painted-ceramic-serving-bowl-set',
    name: 'Hand-Painted Ceramic Serving Bowl Set',
    brand: 'Nourish Organics',
    category: 'Kitchen & Dining',
    subCategory: 'Serveware & Dining',
    originMaker: 'Khurja, UP • Packed in Kochi, Kerala',
    specs: 'Glazed Ceramic • Azure Blue • 20 × 20 × 10 cm • 1.2 kg • Microwave & Dishwasher Safe',
    highlights: [
      'Glazed Ceramic • Azure Blue • 20 × 20 × 10 cm • 1.2 kg',
      'Microwave & Dishwasher Safe',
      'Fade-resistant hand-painted floral motif',
    ],
    description:
      'A handcrafted set of glazed ceramic serving bowls with a fade-resistant floral motif, ideal for salads, pastas, and everyday Indian dining.',
    variants: [{ label: '1.2 kg', mrp: 1499, price: 1299, sku: 'SKU001' }],
    returnPolicy: '7-Day Returnable',
    gstRate: '18% GST',
    nonPerishable: true,
    images: [
      '/images/products/bowl1.webp',
      '/images/products/bowl2.webp',
      '/images/products/bowl3.webp',
    ],
  },
  {
    id: 'indulekha-bringha-ayurvedic-hair-oil',
    name: 'Indulekha Bringha Ayurvedic Hair Oil',
    brand: 'Indulekha',
    category: 'Ayurvedic',
    subCategory: 'Hair Oils & Serums',
    originMaker: 'Thalassery, Kerala',
    specs: 'Bhringraj, Amla & Svetakutaja in Virgin Coconut Oil • Integrated Comb Applicator',
    highlights: [
      'Prepared with Bhringraj, Amla & Svetakutaja in virgin coconut oil',
      'Easy comb applicator for direct scalp application',
      'Free from parabens, sulphates, silicones & synthetic dyes',
    ],
    description:
      'Traditional Kerala botanical hair oil crafted with Bhringraj and 10 herbs infused in virgin coconut oil, featuring an integrated comb applicator for clean, mess-free daily scalp care.',
    variants: [
      { label: '50 ml', mrp: 269, price: 230, sku: 'BH001' },
      { label: '100 ml', mrp: 432, price: 399, sku: 'BH002' },
    ],
    returnPolicy: '7-Day Returnable',
    gstRate: '5% GST',
    nonPerishable: true,
    images: [
      '/images/products/oil1.webp',
      '/images/products/oil2.webp',
      '/images/products/oil3.webp',
      '/images/products/oil4.webp',
    ],
  },
  {
    id: 'daawat-golden-sella-premium-basmati-rice',
    name: 'Daawat Golden Sella Premium Basmati Rice',
    brand: 'Daawat',
    category: 'Groceries',
    subCategory: 'Whole Grains & Millets',
    originMaker: 'Haryana, India',
    specs: '100% Veg • Parboiled Extra-Long Grain • Non-Sticky',
    highlights: [
      '100% Veg • Parboiled Extra-Long Grain',
      'Non-sticky texture crafted for biryani & pulao',
      'Delivers rich aroma and superior flavor absorption',
    ],
    description:
      'Premium parboiled extra-long grain basmati rice crafted for biryani and pulao, delivering fluffy non-sticky grains with rich aroma and flavor absorption.',
    variants: [{ label: '1 kg', mrp: 215, price: 179, sku: 'GN002' }],
    returnPolicy: '7-Day Returnable',
    gstRate: '5% GST',
    nonPerishable: true,
    images: [
      '/images/products/rice1.webp',
      '/images/products/rice2.webp',
      '/images/products/rice3.webp',
      '/images/products/rice4.webp',
    ],
  },
  {
    id: 'premium-handloom-kerala-kasavu-mundu',
    name: 'Premium Handloom Kerala Kasavu Mundu (Dhoti)',
    brand: 'HMK Heritage',
    category: 'Fashion',
    subCategory: "Men's Ethnic & Handloom",
    originMaker: 'Kuthampully Handloom Weavers Cooperative, Thrissur, Kerala',
    specs: '100% Pure Unbleached Cotton & Gold Zari • Relaxed Fit • Hand Wash Cold',
    highlights: [
      '100% Pure Unbleached Cotton & Gold Zari',
      'Relaxed Fit • Hand Wash Cold',
      'Handwoven in Kuthampully for weddings, Onam & festive occasions',
    ],
    description:
      'Authentic Kerala Kasavu Mundu handwoven by master artisans in Kuthampully from breathable unbleached cotton with a tarnish-resistant gold zari border for weddings, Onam, and festive occasions.',
    variants: [
      { label: 'XS', mrp: 799, price: 659, sku: 'SKU004' },
      { label: 'M', mrp: 999, price: 699, sku: 'KSV001' },
      { label: 'L', mrp: 1599, price: 1299, sku: 'KSV002' },
      { label: 'XL', mrp: 2199, price: 1799, sku: 'KSV003' },
    ],
    returnPolicy: '7-Day Returnable',
    gstRate: '5% GST',
    nonPerishable: true,
    images: [
      '/images/products/kasav1.webp',
      '/images/products/kasav2.webp',
      '/images/products/kasav3.webp',
    ],
  },
  {
    id: 'la-shield-mineral-sunscreen-spf-50',
    name: 'La Shield Mineral Sunscreen SPF 50+',
    brand: 'La Shield',
    category: 'Personal Care',
    subCategory: 'Face Care (Cleansers & Masks)',
    originMaker: 'India',
    specs: 'SPF 50+ Broad Spectrum • Mineral UV Filters • Oil-Free Matte Finish',
    highlights: [
      'Non-chemical mineral UV protection',
      'SPF 50+ Broad Spectrum matte finish',
      'Lightweight, non-greasy daily wear formula',
    ],
    description:
      'A gentle, non-chemical mineral sunscreen formulated for broad-spectrum SPF 50+ sun protection with a smooth, oil-free matte finish suitable for everyday Indian weather.',
    variants: [{ label: '50 g', mrp: 540, price: 449, sku: 'LS001' }],
    returnPolicy: '7-Day Returnable',
    gstRate: '18% GST',
    nonPerishable: true,
    images: [
      '/images/products/sunscreen1.webp',
      '/images/products/sunscreen2.webp',
      '/images/products/sunscreen3.webp',
    ],
  },
  {
    id: 'aurelia-natural-organic-dish-soap',
    name: 'Aurelia Natural & Organic Dish Soap',
    brand: 'Aurelia',
    category: 'Kitchen & Dining',
    subCategory: 'Kitchen Tools & Prep',
    originMaker: 'India',
    specs: '500 ml Amber Pump Bottle • Bamboo & Coconut Extracts • Phosphate-Free',
    highlights: [
      'Bamboo & coconut plant-based cleansing extracts',
      'Eco-friendly, biodegradable & phosphate-free',
      'Gentle on hands while cutting everyday kitchen grease',
    ],
    description:
      'Plant-based bamboo and coconut liquid dish soap crafted for safe, residue-free utensil cleaning with a refillable amber pump bottle.',
    variants: [{ label: '500 ml', mrp: 349, price: 299, sku: 'AUR001' }],
    returnPolicy: '7-Day Returnable',
    gstRate: '18% GST',
    nonPerishable: true,
    images: [
      '/images/products/dishwash1.webp',
      '/images/products/dishwash2.webp',
      '/images/products/dishwash3.webp',
      '/images/products/dishwash4.webp',
    ],
  },
];

export function calcDiscountPercent(mrp: number, price: number): number {
  if (mrp <= price || mrp <= 0) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
