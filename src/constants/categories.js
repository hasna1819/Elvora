/**
 * Product categories for ELVORA
 * Used in filters, admin forms, and navigation
 */

export const SUMMER_CATEGORIES = [
  'Sunglasses',
  'Hats',
  'T-Shirts',
  'Shorts',
  'Swimwear',
  'Sandals',
  'Water Bottles',
  'Beach Bags',
]

export const WINTER_CATEGORIES = [
  'Hoodies',
  'Jackets',
  'Sweaters',
  'Scarves',
  'Gloves',
  'Beanies',
  'Boots',
  'Thermal Wear',
  'Blankets',
]

export const ALL_CATEGORIES = [...SUMMER_CATEGORIES, ...WINTER_CATEGORIES]

export const SEASONS = ['summer', 'winter']

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]
