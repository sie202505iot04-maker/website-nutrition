/**
 * Verified product catalogue — see docs/PRODUCT_CATALOG.md.
 * `source*` fields are the original wording from nowa-pro.com.
 * `lede` is newly written copy that restates only those facts.
 * Anything not published by the source is `null` and renders as "Not yet published".
 */
export type PackType = 'jar' | 'pouch' | 'bar' | 'carton' | 'tub'

export interface Product {
  slug: string
  name: string
  category: 'Breakfast' | 'Spreads' | 'Snacks' | 'Protein' | 'Pantry'
  sourceDescription: string | null
  sourceTagline: string | null
  highlight: string[] // e.g. ["25g Protein", "No Sugar Added"]
  features: string[]
  lede: string
  /** Components explicitly named in the product's own source copy */
  namedComponents: string[]
  /** Ingredient-spotlight ids that this product's own copy names */
  ingredientIds: string[]
  flavour: string | null
  price: null
  /** Net weight / pack size, only when read from the brand's own pack or site */
  packSizes: string | null
  variants: null
  ingredientList: null
  nutrition: null
  usage: null
  featured: boolean
  visual: { pack: PackType; tone: string; accent: string; label: string }
  /** Real product photograph supplied by the brand (background removed). Falls back to the SVG render when absent. */
  image?: { src: string; width: number; height: number; alt: string; og?: string }
  /** Where the facts for this product were read from */
  source?: 'site' | 'pack'
}

export const products: Product[] = [
  {
    // Facts read from the printed pack (photo supplied by the brand, 28 Nov 2026).
    slug: 'butterscotch-oats',
    name: 'Butterscotch Oats',
    category: 'Breakfast',
    sourceDescription: null,
    sourceTagline: 'Premium Breakfast',
    highlight: ['24g Protein per 100g', 'No Refined Sugar'],
    features: ['Sweetened with organic jaggery', 'Made with whole grain oats', 'Fibre-rich', 'Gluten-free'],
    lede: 'Butterscotch oats for a premium breakfast. Whole grain oats sweetened with organic jaggery instead of refined sugar, with 24g of protein in every 100g. Fibre-rich and gluten-free.',
    namedComponents: ['Whole grain oats', 'Organic jaggery'],
    ingredientIds: ['oats'],
    flavour: 'Butterscotch',
    price: null, packSizes: '1 kg (2.2 lbs)', variants: null, ingredientList: null, nutrition: null, usage: null,
    featured: true,
    visual: { pack: 'pouch', tone: '#D9824A', accent: '#6B3A22', label: 'BUTTERSCOTCH' },
    image: { src: '/images/products/butterscotch-oats.webp', og: '/images/products/butterscotch-oats-og.jpg', width: 660, height: 905, alt: 'Nowa Pro Butterscotch Oats 1 kg pouch: no refined sugar, organic jaggery, whole grain oats, 24g protein per 100g' },
    source: 'pack',
  },
  {
    slug: 'chocolate-oats',
    name: 'High Protein Chocolate Oats',
    category: 'Breakfast',
    sourceDescription: null,
    sourceTagline: 'High protein',
    highlight: ['24g Protein per 100g', 'No Refined Sugar'],
    features: ['Sweetened with jaggery', 'With nuts and seeds', 'Chocolate flavour'],
    lede: 'Chocolate oats built around protein: 24g in every 100g, sweetened with jaggery instead of refined sugar, and finished with nuts and seeds.',
    namedComponents: ['Oats', 'Jaggery', 'Nuts and seeds'],
    ingredientIds: ['oats'],
    flavour: 'Chocolate',
    price: null, packSizes: null, variants: null, ingredientList: null, nutrition: null, usage: null,
    featured: true,
    visual: { pack: 'pouch', tone: '#E8CDB4', accent: '#7A4A35', label: 'CHOCOLATE' },
    image: { src: '/images/products/chocolate-oats.webp', og: '/images/products/chocolate-oats-og.jpg', width: 535, height: 814, alt: 'Nowa Pro High Protein Chocolate Oats pouch: 24g protein per 100g, no refined sugar, sweetened with jaggery' },
    source: 'pack',
  },
  {
    slug: 'protein-oats',
    name: 'Protein Oats',
    category: 'Breakfast',
    sourceDescription: 'Creamy, protein-packed oats with real ingredients',
    sourceTagline: null,
    highlight: ['25g Protein', 'No Sugar Added'],
    features: ['Slow-release energy', 'Fiber-rich', 'Vanilla cinnamon flavor'],
    lede: 'A creamy bowl of oats with vanilla and cinnamon, carrying 25g of protein and no added sugar. Fibre-rich, slow-release energy for the first meal of the day.',
    namedComponents: ['Oats'],
    ingredientIds: ['oats'],
    flavour: 'Vanilla cinnamon',
    price: null, packSizes: null, variants: null, ingredientList: null, nutrition: null, usage: null,
    featured: true,
    visual: { pack: 'pouch', tone: '#E9DCC6', accent: '#B5733A', label: 'OATS' },
  },
  {
    slug: 'premium-muesli',
    name: 'Premium Muesli',
    category: 'Breakfast',
    sourceDescription: 'Nutrient-dense muesli with nuts and seeds',
    sourceTagline: null,
    highlight: ['20g Protein', 'Crunchy & Satisfying'],
    features: ['Almonds & walnuts', 'Real honey', 'No preservatives'],
    lede: 'A crunchy, nutrient-dense muesli of nuts and seeds, with almonds, walnuts and real honey. 20g of protein, and no preservatives.',
    namedComponents: ['Almonds', 'Walnuts', 'Honey', 'Nuts and seeds'],
    ingredientIds: ['almonds', 'honey'],
    flavour: null,
    price: null, packSizes: null, variants: null, ingredientList: null, nutrition: null, usage: null,
    featured: true,
    visual: { pack: 'carton', tone: '#C9B48F', accent: '#3E4A3B', label: 'MUESLI' },
  },
  {
    slug: 'clean-peanut-butter',
    name: 'Clean Peanut Butter',
    category: 'Spreads',
    sourceDescription: 'Smooth, creamy peanut butter perfection',
    sourceTagline: 'Clean, delicious and protein-rich',
    highlight: ['8g Protein per serving', 'Organic'],
    features: ['Cold-pressed', 'No added oils', 'Single-origin peanuts'],
    lede: 'Smooth and creamy, cold-pressed from single-origin peanuts with no added oils. 8g of protein in every serving.',
    namedComponents: ['Peanuts'],
    ingredientIds: [],
    flavour: null,
    price: null, packSizes: null, variants: null, ingredientList: null, nutrition: null, usage: null,
    featured: true,
    visual: { pack: 'jar', tone: '#9C6434', accent: '#F3EEE6', label: 'PEANUT' },
  },
  {
    slug: 'protein-bars',
    name: 'Protein Bars',
    category: 'Snacks',
    sourceDescription: 'Delicious, guilt-free nutrition bars',
    sourceTagline: 'Clean, delicious and protein-rich',
    highlight: ['20g Protein', 'Real Food Bar'],
    features: ['Chocolate almond', 'No corn syrup', 'Portable nutrition'],
    lede: 'A real-food bar in chocolate almond with 20g of protein and no corn syrup. Built to travel in a bag, a pocket, a desk drawer.',
    namedComponents: ['Chocolate', 'Almond'],
    ingredientIds: ['almonds'],
    flavour: 'Chocolate almond',
    price: null, packSizes: null, variants: null, ingredientList: null, nutrition: null, usage: null,
    featured: true,
    visual: { pack: 'bar', tone: '#3B2A21', accent: '#D99A5B', label: 'BAR' },
  },
  {
    slug: 'protein-powder',
    name: 'Protein Powder',
    category: 'Protein',
    sourceDescription: null,
    sourceTagline: 'All the protein you need',
    highlight: [],
    features: [],
    lede: 'All the protein you need, from the range built on fully declared labels. Full specifications are being prepared for publication.',
    namedComponents: [],
    ingredientIds: [],
    flavour: null,
    price: null, packSizes: null, variants: null, ingredientList: null, nutrition: null, usage: null,
    featured: false,
    visual: { pack: 'tub', tone: '#1E2823', accent: '#E3B66A', label: 'PROTEIN' },
  },
  {
    slug: 'plant-protein',
    name: 'Plant Protein',
    category: 'Protein',
    sourceDescription: null,
    sourceTagline: 'Plant protein comes clean',
    highlight: [],
    features: [],
    lede: 'Plant protein comes clean. Full specifications are being prepared for publication.',
    namedComponents: [],
    ingredientIds: [],
    flavour: null,
    price: null, packSizes: null, variants: null, ingredientList: null, nutrition: null, usage: null,
    featured: false,
    visual: { pack: 'pouch', tone: '#56664F', accent: '#F3EEE6', label: 'PLANT' },
  },
  {
    slug: 'edible-plant-protein',
    name: 'Edible Plant Protein',
    category: 'Protein',
    sourceDescription: null,
    sourceTagline: 'Plant protein comes clean',
    highlight: [],
    features: [],
    lede: 'Plant protein, made to be eaten. Full specifications are being prepared for publication.',
    namedComponents: [],
    ingredientIds: [],
    flavour: null,
    price: null, packSizes: null, variants: null, ingredientList: null, nutrition: null, usage: null,
    featured: false,
    visual: { pack: 'tub', tone: '#A4AF96', accent: '#0F1512', label: 'EDIBLE' },
  },
  {
    slug: 'jaggery-powder',
    name: 'Jaggery Powder',
    category: 'Pantry',
    sourceDescription: null,
    sourceTagline: null,
    highlight: [],
    features: [],
    lede: 'Part of the Nowa range. Full specifications are being prepared for publication.',
    namedComponents: ['Jaggery'],
    ingredientIds: [],
    flavour: null,
    price: null, packSizes: null, variants: null, ingredientList: null, nutrition: null, usage: null,
    featured: false,
    visual: { pack: 'pouch', tone: '#B5733A', accent: '#FAF7F2', label: 'JAGGERY' },
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)

export const relatedProducts = (p: Product, n = 3) => {
  const same = products.filter((x) => x.slug !== p.slug && x.category === p.category)
  const rest = products.filter((x) => x.slug !== p.slug && x.category !== p.category && x.featured)
  return [...same, ...rest].slice(0, n)
}

/** Facts that apply to the whole range (FAQ on nowa-pro.com). */
export const rangeFacts = {
  storage: 'Store in a cool, dry place away from direct sunlight.',
  shelfLife: 'Packaging is designed to keep products fresh for up to 12 months from the production date.',
  allergens: 'Nowa products contain nuts (almonds, peanuts). Please review the full ingredient list before purchase. All allergens are clearly labelled.',
  testing: 'Every batch is third-party tested for heavy metals, pesticides and microbial contaminants.',
}
