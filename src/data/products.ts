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
  packSizes: null
  variants: null
  ingredientList: null
  nutrition: null
  usage: null
  featured: boolean
  visual: { pack: PackType; tone: string; accent: string; label: string }
}

export const products: Product[] = [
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
