import { ACTIVE_CATEGORIES } from './categories';

export interface MarketplaceCategory {
  id: string;
  name: string;
  shortDesc: string;
  examples: string;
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

export const ALLOWED_CATEGORIES: MarketplaceCategory[] = ACTIVE_CATEGORIES.map((cat) => ({
  id: cat.id,
  name: cat.name,
  shortDesc: cat.subCategoriesSummary,
  examples: cat.subCategoriesSummary,
}));

export const SELLER_ONBOARDING_STEPS: OnboardingStep[] = [
  {
    stepNumber: '01',
    title: 'Mobile Verification',
    subtitle: 'Instant Sign-In on Seller App',
    description:
      'Sign up in seconds on the OrgaHome Seller App using secure Indian mobile OTP verification.',
    badgeText: 'STEP 01',
  },
  {
    stepNumber: '02',
    title: 'Business Details',
    subtitle: 'GSTIN or Enrolment ID KYC',
    description:
      'Enter your Regular/Composition GSTIN or free Government Enrolment ID and set your doorstep pickup address.',
    badgeText: 'KYC',
  },
  {
    stepNumber: '03',
    title: 'Bank Verification',
    subtitle: 'Doorstep Courier & Bank Match',
    description:
      'Verify your bank account number and IFSC automatically for secure direct settlements.',
    badgeText: 'VERIFICATION',
  },
  {
    stepNumber: '04',
    title: 'Store Setup',
    subtitle: 'Direct NEFT / IMPS Settlements',
    description:
      'Add your store name, publish your non-perishable catalog, and receive direct NEFT/IMPS payouts after the 7-day return window.',
    badgeText: 'PAYOUTS',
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
      'OrgaHome strictly hosts packaged, shelf-stable, handmade, natural, and culturally inspired non-perishable goods across 10 curated categories—Groceries, Kitchen & Dining, Fashion, Personal Care, Ayurvedic, Beverages, Baby & Kids, Furniture & Decor, Home & Garden, and Pet Care. Fresh perishable vegetables, fruits, and unverified medical cure claims are not permitted.',
  },
  {
    question: 'How does shipping and doorstep pickup work for sellers?',
    answer:
      'All deliveries are fulfilled through verified nationwide courier partners. Once a seller accepts an order (within the 48-hour dispatch readiness SLA) and packs the item, an assigned courier partner picks up the parcel right from the seller’s registered home or studio doorstep and delivers to the buyer in 3–7 business days.',
  },
  {
    question: 'How do buyer returns and refunds work?',
    answer:
      'Buyers enjoy a 7-day return window from the date of delivery for eligible damaged, defective, wrong, or unused items. Prepaid orders placed via authorized online payment gateways (UPI, Cards, NetBanking) are refunded automatically to the original payment method within 5–7 business days, while COD orders are refunded via UPI or IMPS bank transfer within 5–7 business days after return verification.',
  },
  {
    question: 'When and how do verified sellers receive payouts?',
    answer:
      'Seller earnings follow a 7-day post-delivery escrow window (matching the 7-day buyer return window). Once the return window closes cleanly, OrgaHome transfers the net payout directly via NEFT/IMPS to the seller’s verified bank account, after statutory deductions such as 0.5% Sec 52 GST TCS (where applicable; 0% on Enrolment ID) and Income Tax TDS.',
  },
  {
    question: 'What payment methods can customers use on OrgaHome?',
    answer:
      'Shoppers can pay securely using UPI, Debit/Credit Cards, and NetBanking through RBI-compliant payment gateways, or select Cash on Delivery (COD) across eligible serviceable Indian pincodes inside the OrgaHome Customer Mobile App.',
  },
];
