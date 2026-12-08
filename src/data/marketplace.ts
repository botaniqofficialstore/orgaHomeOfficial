export interface MarketplaceCategory {
  id: string;
  name: string;
  shortDesc: string;
  examples: string;
}

export type CatalogFilter =
  | 'All'
  | 'Kitchen'
  | 'Superfoods'
  | 'Décor'
  | 'Natural Care'
  | 'Fashion & Home';

export interface MarketplaceProduct {
  id: string;
  name: string;
  filterCategory: Exclude<CatalogFilter, 'All'>;
  microLabel: string;
  categoryLabel: string;
  originState: string;
  sellerName: string;
  sellerBadge: string;
  priceInr: number;
  shortPackTag: string;
  weightOrSpec: string;
  description: string;
  highlights: string[];
  returnEligible: boolean;
  deliveryEstimate: string;
  dispatchScope: 'Pan-India (GSTIN Verified)' | 'Home-State / Pan-India';
  headerTintClass: string;
}

export interface OnboardingStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  badgeText: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const ALLOWED_CATEGORIES: MarketplaceCategory[] = [
  {
    id: 'superfoods-oils',
    name: 'Organic Superfoods & Cold-Pressed Oils',
    shortDesc:
      'Packaged, shelf-stable wood-pressed oils, millet mixes, raw honey, and regional dry pantry staples.',
    examples: 'Virgin coconut oil, til oil, forest honey, hand-pounded spices',
  },
  {
    id: 'traditional-utensils',
    name: 'Traditional Utensils & Kitchen Essentials',
    shortDesc:
      'Artisan-crafted brass, earthen clay, seasoned cast iron, and neem wood cookware built for everyday Indian kitchens.',
    examples: 'Cast iron kadai, terracotta pots, brass tadka pans, wooden spoons',
  },
  {
    id: 'cultural-decor',
    name: 'Cultural & Festive Home Décor',
    shortDesc:
      'Mud lamps, hand-painted terracotta, festival torans, and regional Indian art directly from home studios.',
    examples: 'Clay diyas, Dokra accents, Madhubani wall plates, brass bells',
  },
  {
    id: 'natural-personal-care',
    name: 'Natural Personal Care & Wellness Blends',
    shortDesc:
      'Small-batch botanical bathing bars, ubtan powders, hair cleansers, and cold-processed body care essentials.',
    examples: 'Shikakai powder, rosewater mist, neem wood combs, ubtan blends',
  },
  {
    id: 'handcrafted-fashion',
    name: 'Handcrafted Fashion & Handloom Textiles',
    shortDesc:
      'Woven cotton stoles, block-printed dupattas, embroidered pouches, and heritage handloom apparel.',
    examples: 'Kasavu stoles, Bagh print scarves, hand-stitched totes',
  },
  {
    id: 'natural-baby-kids',
    name: 'Natural Baby & Kids Essentials',
    shortDesc:
      'Soft unbleached cotton muslins, lacquer-free wooden toys, and gentle plant-based bath accessories.',
    examples: 'Channapatna wooden rattles, cotton swaddles, gentle wash powders',
  },
  {
    id: 'home-garden',
    name: 'Home Garden & Planters',
    shortDesc:
      'Breathable clay planters, cocopeat mixes, vermicompost pouches, and balcony gardening accessories.',
    examples: 'Terracotta pot sets, coir hanging baskets, dry potting blends',
  },
  {
    id: 'natural-pet-care',
    name: 'Natural Pet Care',
    shortDesc:
      'Gentle botanical pet shampoos, woven cotton pet bedding, and natural grooming brushes crafted at home.',
    examples: 'Oatmeal pet wash bars, knotted cotton chew ropes, bamboo brushes',
  },
];

export const CATALOG_FILTERS: CatalogFilter[] = [
  'All',
  'Kitchen',
  'Superfoods',
  'Décor',
  'Natural Care',
  'Fashion & Home',
];

export const FEATURED_PRODUCTS: MarketplaceProduct[] = [
  {
    id: 'prod-coconut-oil',
    name: 'Cold-Pressed Virgin Coconut Oil (500 ml)',
    filterCategory: 'Superfoods',
    microLabel: 'SUPERFOODS',
    categoryLabel: 'Organic Superfoods & Cold-Pressed Oils',
    originState: 'Kerala',
    sellerName: 'Malabar Kitchen Collective',
    sellerBadge: 'Verified Home Maker',
    priceInr: 380,
    shortPackTag: '500 ml',
    weightOrSpec: '500 ml • Glass Bottle • Non-Perishable Packaged Pantry Item',
    description:
      'Extracted slowly from sun-dried Kerala coconut kernels using traditional wooden presses at low temperatures. Bottled in tamper-evident glass packaging with a 12-month shelf life.',
    highlights: [
      'Unrefined, single-origin Kerala coconuts',
      'Zero artificial preservatives or mineral oils',
      'Sealed leak-proof transit packaging via Shiprocket',
    ],
    returnEligible: true,
    deliveryEstimate: '3–7 business days via Shiprocket',
    dispatchScope: 'Pan-India (GSTIN Verified)',
    headerTintClass: 'bg-[#FEF3C7]/75 text-[#B45309]',
  },
  {
    id: 'prod-cast-iron-kadai',
    name: 'Hand-Beaten Cast Iron Kadai (10 Inch)',
    filterCategory: 'Kitchen',
    microLabel: 'KITCHEN',
    categoryLabel: 'Traditional Utensils & Kitchen Essentials',
    originState: 'Tamil Nadu',
    sellerName: 'Salem Iron Craft',
    sellerBadge: 'Verified Artisan',
    priceInr: 1190,
    shortPackTag: '10 Inch',
    weightOrSpec: '2.4 kg • 10 Inch Diameter • Pre-Seasoned with Vegetable Oil',
    description:
      'Heavy-gauge cast iron kadai shaped by third-generation metal artisans in Salem. Pre-seasoned with food-grade oil and ready for everyday Indian tempering, sautéing, and slow roasting.',
    highlights: [
      'Thick base retains even cooking heat',
      'Ergonomic forged side loop handles',
      'Includes printed seasoning & care card',
    ],
    returnEligible: true,
    deliveryEstimate: '3–7 business days via Shiprocket',
    dispatchScope: 'Pan-India (GSTIN Verified)',
    headerTintClass: 'bg-[#EBF5EE] text-[#166534]',
  },
  {
    id: 'prod-terracotta-diyas',
    name: 'Hand-Painted Terracotta Diya & Brass Bell Set',
    filterCategory: 'Décor',
    microLabel: 'DÉCOR',
    categoryLabel: 'Cultural & Festive Home Décor',
    originState: 'Rajasthan',
    sellerName: 'Jaipur Clay Studio',
    sellerBadge: 'Verified Home Maker',
    priceInr: 420,
    shortPackTag: 'Set of 6',
    weightOrSpec: 'Set of 6 Diyas + 1 Miniature Hanging Bell • 680 g Box',
    description:
      'Wheel-thrown clay lamps hand-painted with mineral motifs by home-based women artisans in Jaipur, paired with a resonant cast brass bell for festive doorways and prayer corners.',
    highlights: [
      'Natural river-clay firing with smooth wax-free finish',
      'Multi-layered honeycomb cushioning for safe delivery',
      'Reusable across seasonal festivals and daily lighting',
    ],
    returnEligible: true,
    deliveryEstimate: '3–7 business days via Shiprocket',
    dispatchScope: 'Home-State / Pan-India',
    headerTintClass: 'bg-[#FFF0EC] text-[#C2410C]',
  },
  {
    id: 'prod-shikakai-powder',
    name: 'Herbal Shikakai & Hibiscus Hair Wash Powder',
    filterCategory: 'Natural Care',
    microLabel: 'NATURAL CARE',
    categoryLabel: 'Natural Personal Care & Wellness Blends',
    originState: 'Karnataka',
    sellerName: 'Coorg Botanicals Home',
    sellerBadge: 'Verified Home Maker',
    priceInr: 240,
    shortPackTag: '250 g',
    weightOrSpec: '250 g • Resealable Kraft Stand-Up Pouch',
    description:
      'Finely milled sun-dried shikakai pods, dried red hibiscus petals, and reetha prepared in small home batches for gentle scalp cleansing and traditional hair-washing routines.',
    highlights: [
      '100% plant-derived cleansing botanicals, sulfate-free',
      'Micro-sieved texture mixes smoothly with warm water',
      'Moisture-locked craft pouch with batch date',
    ],
    returnEligible: true,
    deliveryEstimate: '3–7 business days via Shiprocket',
    dispatchScope: 'Home-State / Pan-India',
    headerTintClass: 'bg-[#FFF1F2] text-[#BE123C]',
  },
  {
    id: 'prod-kashmiri-stole',
    name: 'Handwoven Kashmiri Cotton Stole with Sozni Border',
    filterCategory: 'Fashion & Home',
    microLabel: 'FASHION & HOME',
    categoryLabel: 'Handcrafted Fashion & Handloom Textiles',
    originState: 'Kashmir',
    sellerName: 'Srinagar Loom Craft',
    sellerBadge: 'Verified Artisan',
    priceInr: 1450,
    shortPackTag: '2.1 m',
    weightOrSpec: '2.1 m × 0.6 m • Breathable Handspun Cotton with Sozni Needle Stitch',
    description:
      'Woven on traditional family looms in Kashmir and finished with fine hand-embroidered Sozni floral borders suitable for year-round drape and cultural gatherings.',
    highlights: [
      'Authentic hand-embroidered Sozni needlework motif',
      'Soft breathable cotton suited across Indian seasons',
      'Packed in reusable cloth drawstring sleeve',
    ],
    returnEligible: true,
    deliveryEstimate: '3–7 business days via Shiprocket',
    dispatchScope: 'Pan-India (GSTIN Verified)',
    headerTintClass: 'bg-[#F5F0E6] text-[#78350F]',
  },
  {
    id: 'prod-sesame-oil',
    name: 'Wood-Pressed Black Sesame (Til) Cooking Oil',
    filterCategory: 'Superfoods',
    microLabel: 'SUPERFOODS',
    categoryLabel: 'Organic Superfoods & Cold-Pressed Oils',
    originState: 'Gujarat',
    sellerName: 'Saurashtra Ghani House',
    sellerBadge: 'Verified Small Maker',
    priceInr: 460,
    shortPackTag: '500 ml',
    weightOrSpec: '500 ml • Tin-Sealed Amber Bottle • Packaged Non-Perishable',
    description:
      'Aromatic black sesame oil cold-pressed in small wooden ghani drums using clean unroasted seeds. Ideal for traditional pickles, chutneys, tempering, and regional home recipes.',
    highlights: [
      'Single-press batch extraction under 40°C',
      'Naturally sediment-filtered through muslin cloth',
      'Long ambient shelf life without refrigeration',
    ],
    returnEligible: true,
    deliveryEstimate: '3–7 business days via Shiprocket',
    dispatchScope: 'Pan-India (GSTIN Verified)',
    headerTintClass: 'bg-[#FEF3C7]/75 text-[#B45309]',
  },
  {
    id: 'prod-odisha-planters',
    name: 'Terracotta & Dokra Accent Planter Trio',
    filterCategory: 'Fashion & Home',
    microLabel: 'FASHION & HOME',
    categoryLabel: 'Home Garden & Planters',
    originState: 'Odisha',
    sellerName: 'Kalinga Craft Collective',
    sellerBadge: 'Verified Artisan',
    priceInr: 590,
    shortPackTag: 'Set of 3',
    weightOrSpec: 'Set of 3 Clay Pots (5 Inch) + Coir Drainage Discs',
    description:
      'Porous kiln-fired terracotta balcony pots accented with traditional Odisha tribal rings and pressed coconut coir liners that prevent soil washout while keeping balcony floors tidy.',
    highlights: [
      'Natural airflow through unglazed clay walls',
      'Custom double-corrugated box with foam separators',
      'Ideal for indoor succulents, tulsi, and windowsill herbs',
    ],
    returnEligible: true,
    deliveryEstimate: '3–7 business days via Shiprocket',
    dispatchScope: 'Home-State / Pan-India',
    headerTintClass: 'bg-[#F5F0E6] text-[#78350F]',
  },
  {
    id: 'prod-neem-comb',
    name: 'Handcrafted Young Neem Wood Detangling Comb',
    filterCategory: 'Natural Care',
    microLabel: 'NATURAL CARE',
    categoryLabel: 'Natural Personal Care & Wellness Blends',
    originState: 'Assam',
    sellerName: 'Brahmaputra Woodcraft',
    sellerBadge: 'Verified Home Maker',
    priceInr: 180,
    shortPackTag: '18 cm',
    weightOrSpec: '18 cm Wide-Tooth Comb • Polished with Natural Beeswax',
    description:
      'Carved from seasoned neem timber and smoothed by hand to glide through wet or dry hair without static snagging. Compact, plastic-free grooming staple crafted by home woodworkers.',
    highlights: [
      'Rounded tooth tips for comfortable everyday brushing',
      'Zero synthetic varnish or plastic coatings',
      'Lightweight travel-ready cotton pouch included',
    ],
    returnEligible: true,
    deliveryEstimate: '3–7 business days via Shiprocket',
    dispatchScope: 'Home-State / Pan-India',
    headerTintClass: 'bg-[#FFF1F2] text-[#BE123C]',
  },
];

export const SELLER_ONBOARDING_STEPS: OnboardingStep[] = [
  {
    stepNumber: '01',
    title: 'Mobile OTP Verification',
    subtitle: 'Instant Sign-In on Seller App',
    description:
      'Register using your active Indian mobile number and OTP inside the OrgaHome Seller App—no complex paperwork to get started.',
    badgeText: '1-Min Sign Up',
  },
  {
    stepNumber: '02',
    title: 'Business & Tax KYC',
    subtitle: 'GSTIN or Enrolment ID KYC',
    description:
      'Verify your Regular GSTIN (pan-India, 0.5% Sec 52 TCS), Composition GSTIN, or free Government GST Enrolment ID (home state, 0% TCS).',
    badgeText: 'Automated KYC',
  },
  {
    stepNumber: '03',
    title: 'Pickup & Bank Verification',
    subtitle: 'Doorstep Courier & Bank Match',
    description:
      'Set your home or studio pickup pincode for Shiprocket courier pickup and complete automated bank account + IFSC holder verification.',
    badgeText: 'Bank Verified',
  },
  {
    stepNumber: '04',
    title: 'Go Live & 7-Day Bank Payouts',
    subtitle: 'Direct NEFT / IMPS Settlements',
    description:
      'Publish non-perishable handmade or natural products, accept orders within 48 hours, and receive direct bank payouts after 7-day escrow.',
    badgeText: 'Direct Payouts',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Can homemakers sell on OrgaHome without a GST number?',
    answer:
      'Yes. Unregistered small sellers and homemakers in India can sell within their home state on OrgaHome using a free Government GST Enrolment ID generated on the official GST portal (reg.gst.gov.in). Intra-state Enrolment ID orders attract 0% GST TCS. Sellers with a Regular GSTIN unlock pan-India sales across all serviceable Indian states.',
  },
  {
    question: 'What types of products are allowed on OrgaHome?',
    answer:
      'OrgaHome strictly hosts packaged, shelf-stable, handmade, natural, and culturally inspired non-perishable goods across 8 curated categories—such as cold-pressed oils, traditional brass/clay/cast iron utensils, festive décor, natural personal care, handloom textiles, baby essentials, planters, and pet care. Fresh perishable vegetables, fruits, and unverified medical cure claims are not permitted.',
  },
  {
    question: 'How does shipping and doorstep pickup work for sellers?',
    answer:
      'All deliveries are fulfilled through our logistics partner Shiprocket. Once a seller accepts an order (within the 48-hour dispatch readiness SLA) and packs the item, a Shiprocket courier partner picks up the parcel right from the seller’s registered home or studio doorstep and delivers to the buyer in 3–7 business days.',
  },
  {
    question: 'How do buyer returns and refunds work?',
    answer:
      'Buyers enjoy a 7-day return window from the date of delivery for eligible damaged, defective, wrong, or unused items. Prepaid orders placed via PhonePe (UPI, Cards, NetBanking) are refunded automatically to the original payment method within 5–7 business days, while COD orders are refunded via UPI or IMPS bank transfer within 5–7 business days after return verification.',
  },
  {
    question: 'When and how do verified sellers receive payouts?',
    answer:
      'Seller earnings follow a 7-day post-delivery escrow window (matching the 7-day buyer return window). Once the return window closes cleanly, OrgaHome transfers the net payout directly via NEFT/IMPS to the seller’s verified bank account, after statutory deductions such as 0.5% Sec 52 GST TCS (where applicable; 0% on Enrolment ID) and Income Tax TDS.',
  },
  {
    question: 'What payment methods can customers use on OrgaHome?',
    answer:
      'Shoppers can pay securely using UPI, Debit/Credit Cards, and NetBanking through PhonePe Payment Gateway, or select Cash on Delivery (COD) across eligible serviceable Indian pincodes inside the OrgaHome Customer Mobile App.',
  },
];
