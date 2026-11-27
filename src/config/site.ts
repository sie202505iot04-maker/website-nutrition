/**
 * Site-wide configuration.
 * Facts here come from nowa-pro.com (see docs/RESEARCH.md). Items flagged
 * `verified: false` were published by the source but need brand confirmation.
 */
export const siteConfig = {
  name: 'Nowa',
  legalName: 'Nowa Nutrition',
  tagline: 'Where health meets taste',
  url: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://www.nowa-pro.com',
  locale: 'en_IN',
  contact: {
    email: 'support@nowastore.com',
    /** Source lists "+91 90000 90000", which looks like a placeholder. Hidden until confirmed. */
    phone: '+91 90000 90000',
    phoneVerified: false,
    hours: 'Monday to Saturday, 9:00 AM – 7:00 PM',
  },
  commerce: {
    currency: 'INR',
    minimumOrder: 400,
    codFee: 50,
    processing: '24–48 hours',
    /** The live store/catalogue API is suspended, so ordering runs through enquiries. */
    storeOnline: false,
  },
  stats: [
    { value: '10K+', label: 'Customers', verified: false },
    { value: 'Lab', label: 'Tested quality', verified: true },
  ],
  /** Optional endpoints. When empty, forms fall back to a pre-filled email. */
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) || '',
  newsletterEndpoint: (import.meta.env.VITE_NEWSLETTER_ENDPOINT as string | undefined) || '',
} as const

export const navLinks = [
  { to: '/collection', label: 'Collection' },
  { to: '/ingredients', label: 'Ingredients' },
  { to: '/story', label: 'Our Story' },
  { to: '/journal', label: 'Journal' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
] as const
