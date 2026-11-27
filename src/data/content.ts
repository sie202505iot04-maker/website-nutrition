/** Verified brand content from nowa-pro.com, restated. See docs/CONTENT_INVENTORY.md. */

export interface Ingredient {
  id: 'oats' | 'protein' | 'honey' | 'almonds'
  name: string
  summary: string
  benefits: string[]
  color: string
  glow: string
}

export const ingredients: Ingredient[] = [
  {
    id: 'oats',
    name: 'Certified Oats',
    summary: 'Whole grain oats for fibre and sustained energy.',
    benefits: ['Certified gluten-free', 'Slow-digesting carbs', 'Rich in beta-glucans', 'Supports heart health'],
    color: '#E6D3B0',
    glow: '#F3E6CC',
  },
  {
    id: 'protein',
    name: 'Plant-Based Protein Blend',
    summary: 'A complete amino acid profile from natural sources.',
    benefits: ['Pea + rice protein isolate', '25g protein per serving', 'Complete amino acids', 'Naturally digestible'],
    color: '#D9D4C7',
    glow: '#A4AF96',
  },
  {
    id: 'honey',
    name: 'Raw Organic Honey',
    summary: 'Natural sweetness with antioxidants.',
    benefits: ['Raw, unfiltered honey', 'Natural energy', 'Antioxidant properties', 'No artificial aftertaste'],
    color: '#E3A43F',
    glow: '#E3B66A',
  },
  {
    id: 'almonds',
    name: 'Roasted Almonds',
    summary: 'Nutrient-dense nuts for heart-healthy fats.',
    benefits: ['Vitamin E rich', 'Healthy monounsaturated fats', 'Plant-based calcium', 'Natural crunch'],
    color: '#9A5F36',
    glow: '#D99A5B',
  },
]

export const principles = [
  { n: '01', title: 'Complete transparency', body: 'Every ingredient listed, sourced and explained. Nothing kept behind the label.' },
  { n: '02', title: 'Lab tested', body: 'Third-party tested for purity, potency and quality standards.' },
  { n: '03', title: 'Real ingredients', body: 'Recognisable, whole-food based ingredients you would actually choose to eat.' },
  { n: '04', title: 'Performance focused', body: '25g of protein per serving, formulated with strength and recovery in mind.' },
  { n: '05', title: 'Taste that works', body: 'Nutrition that genuinely tastes good, without the chalky aftertaste.' },
  { n: '06', title: 'For real people', body: 'Designed by athletes, nutritionists and people who actually eat clean.' },
]

export const differentiators = [
  'Transparent, readable ingredient lists',
  'Lab-tested for purity and potency',
  'Real food ingredients you recognise',
  'No artificial sweeteners or fillers',
]

export const neverList = [
  { name: 'Artificial sweeteners', note: 'Real sweetness only' },
  { name: 'Fillers & binders', note: 'Only essential ingredients' },
  { name: 'Trans fats', note: 'Heart-healthy fats only' },
  { name: 'Artificial colours', note: 'Natural pigments, always' },
  { name: 'GMO ingredients', note: 'Non-GMO, as stated by Nowa' },
  { name: 'Chemical additives', note: 'Just real food' },
]

export interface Faq { q: string; a: string; needsReview?: string }
export const faqs: Faq[] = [
  {
    q: 'Are your products suitable for vegan diets?',
    a: 'Yes. Nowa products are plant-based, using pea and rice protein blends, and all sweeteners come from natural sources. They suit vegan and vegetarian lifestyles.',
    needsReview: 'Source says "100% plant-based" while Premium Muesli lists real honey.',
  },
  { q: 'Do you test for contaminants?', a: 'Yes. Every batch is third-party tested for heavy metals, pesticides and microbial contaminants.' },
  { q: 'What is your return policy?', a: 'We offer a 30-day satisfaction guarantee. If you are not completely happy with your purchase, we will provide a full refund.' },
  { q: 'How should I store the products?', a: 'Store in a cool, dry place away from direct sunlight. Our packaging is designed to keep products fresh for up to 12 months from the production date.' },
  {
    q: 'Do you offer international shipping?',
    a: 'Yes, we ship to most countries. Shipping times and costs vary by location.',
    needsReview: 'Shipping policy elsewhere refers to Indian pincode serviceability.',
  },
  { q: 'Can I use your products if I have allergies?', a: 'Our products contain nuts (almonds and peanuts). Please review the full ingredient list before purchase. We clearly label all allergens.' },
  { q: 'What is the minimum order value?', a: 'The minimum order value is ₹400.' },
  { q: 'Do you charge for Cash on Delivery?', a: 'Yes. Cash on Delivery carries an additional ₹50 delivery charge.' },
  { q: 'Can I order without logging in?', a: 'You can browse and add to cart without logging in. Login is only required at checkout.' },
]

export interface Policy { slug: string; title: string; summary: string; points: string[]; pending: boolean }
export const policies: Policy[] = [
  {
    slug: 'shipping',
    title: 'Shipping Policy',
    summary: 'Orders are processed in 24–48 hours and dispatched based on serviceable pincode.',
    points: [
      'Orders are processed within 24–48 hours.',
      'Dispatch depends on whether your pincode is serviceable.',
      'Shipping charges are calculated at checkout.',
      'Minimum order value is ₹400.',
      'Cash on Delivery carries an additional ₹50.',
    ],
    pending: true,
  },
  {
    slug: 'returns',
    title: 'Returns & Cancellation',
    summary: 'Cancellation is allowed before dispatch confirmation. Purchases are covered by a 30-day satisfaction guarantee.',
    points: [
      'You can cancel an order before dispatch is confirmed.',
      'If you are not completely happy with your purchase, the 30-day satisfaction guarantee provides a full refund.',
    ],
    pending: true,
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    summary: 'Phone and profile data are used only for account and order management.',
    points: [
      'Your phone number and profile details are used only to manage your account and orders.',
    ],
    pending: true,
  },
  {
    slug: 'terms',
    title: 'Terms of Service',
    summary: 'The full terms of service for purchases from Nowa Nutrition will be published here.',
    points: [],
    pending: true,
  },
  {
    slug: 'cookies',
    title: 'Cookie Policy',
    summary: 'This website does not set advertising or analytics cookies.',
    points: [
      'This site stores a single preference in your browser (whether the intro animation has played this session). It is not shared with anyone.',
    ],
    pending: true,
  },
]

export const storyChapters = [
  { title: 'Clean ingredients', body: 'No fluff and no overpromising. Clear formulas that support training, recovery and consistency.' },
  { title: 'Customer first', body: 'Choosing, ordering and re-ordering should feel effortless, so every decision starts with the person on the other side.' },
  { title: 'Transparent commerce', body: 'Serviceability, order rules and delivery details are stated plainly from the very first step.' },
  { title: 'Everyday performance', body: 'Special enough to look forward to, practical enough to live inside a real routine.' },
]

export interface Article {
  slug: string
  title: string
  category: 'Protein' | 'Nutrition' | 'Fitness'
  date: string
  readMinutes: number
  dek: string
  outline: string[]
}
export const articles: Article[] = [
  {
    slug: 'how-to-choose-protein-powder-in-india',
    title: 'How to Choose Protein Powder in India',
    category: 'Protein',
    date: '2026-08-15',
    readMinutes: 10,
    dek: 'Whey, isolate, blends, flavours, sweeteners and a wall of claims on the front of the pack. A calmer way to decide what actually belongs in your cart.',
    outline: [
      'Start with why you are buying protein powder at all',
      'Protein per serving, and why it is the first number to check',
      'How to read the ingredient list, not the marketing',
      'Whey concentrate versus whey isolate',
      'Why the front label is the least useful part of the pack',
      'Serving size and how it changes every other number',
      'Sugar, carbohydrates and sweeteners',
      'Taste, because you have to enjoy it to use it',
      'The basics of your diet still come first',
      'A short checklist to take shopping',
    ],
  },
  {
    slug: 'how-much-protein-do-you-actually-need',
    title: 'How Much Protein Do You Actually Need in a Day?',
    category: 'Protein',
    date: '2026-08-14',
    readMinutes: 8,
    dek: 'More is not automatically better. A simple way to understand your own protein needs and meet them without overthinking every meal.',
    outline: [
      'What protein actually does in the body',
      'Using body weight as a starting point',
      'What changes if you train regularly',
      'Whether you need protein powder at all',
      'Spreading protein across the day',
      'Signs you may or may not be getting enough',
      'Why the rest of your diet still matters',
    ],
  },
]
