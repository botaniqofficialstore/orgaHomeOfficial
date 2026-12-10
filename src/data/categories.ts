export interface ActiveCategory {
  id: string;
  name: string;
  subCategoriesSummary: string;
  accentBarClass: string;
}

export const ACTIVE_CATEGORIES: ActiveCategory[] = [
  {
    id: 'groceries',
    name: 'Groceries',
    subCategoriesSummary: 'Whole grains, millets, cold-pressed oils, spices, flours & pickles.',
    accentBarClass: 'bg-amber-300',
  },
  {
    id: 'kitchen-dining',
    name: 'Kitchen & Dining',
    subCategoriesSummary: 'Hand-painted serveware, cookware, storage & kitchen essentials.',
    accentBarClass: 'bg-emerald-300',
  },
  {
    id: 'fashion',
    name: 'Fashion',
    subCategoriesSummary: 'Kerala handloom, ethnic wear, organic cotton basics & stoles.',
    accentBarClass: 'bg-rose-300',
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    subCategoriesSummary: 'Cold-pressed soaps, mineral sunscreens, hair oils & face care.',
    accentBarClass: 'bg-violet-300',
  },
  {
    id: 'ayurvedic',
    name: 'Ayurvedic',
    subCategoriesSummary: 'Traditional botanical oils, herbal blends, churnas & wellness staples.',
    accentBarClass: 'bg-lime-300',
  },
  {
    id: 'beverages',
    name: 'Beverages',
    subCategoriesSummary: 'Herbal & green teas, craft coffee, syrups & wellness drinks.',
    accentBarClass: 'bg-orange-300',
  },
  {
    id: 'baby-kids',
    name: 'Baby & Kids',
    subCategoriesSummary: 'Organic cotton apparel, wooden toys, bedding & gentle baby care.',
    accentBarClass: 'bg-yellow-200',
  },
  {
    id: 'furniture-decor',
    name: 'Furniture & Decor',
    subCategoriesSummary: 'Pottery, wall art, lamps, handwoven rugs & home accents.',
    accentBarClass: 'bg-[#FF7A7A]',
  },
  {
    id: 'home-garden',
    name: 'Home & Garden',
    subCategoriesSummary: 'Plant-based cleaners, natural fresheners, seeds, soils & planters.',
    accentBarClass: 'bg-teal-300',
  },
  {
    id: 'pet-care',
    name: 'Pet Care',
    subCategoriesSummary: 'Natural pet treats, grooming essentials, eco-toys & pet bedding.',
    accentBarClass: 'bg-sky-300',
  },
];
