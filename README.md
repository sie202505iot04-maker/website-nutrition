# Nowa — website redesign

A premium, cinematic rebuild of the Nowa (nowa-pro.com) website: React + Vite + TypeScript + Tailwind, a real-time 3D hero and ingredient lab (Three.js / React Three Fiber / Drei), GSAP ScrollTrigger + Lenis scroll choreography, Framer Motion page transitions, prerendered HTML for SEO.

All brand and product facts come from the live nowa-pro.com site (researched 27 Nov 2026). See `docs/`:

| File | What it is |
|---|---|
| `docs/RESEARCH.md` | Every route of the source site, its content, functionality, and the inconsistencies found |
| `docs/PRODUCT_CATALOG.md` | All verified product data, and what is still missing |
| `docs/CONTENT_INVENTORY.md` | Original content → where it lives in the new site |

> **Important:** the source site's product API is suspended, so prices, pack sizes, variants, full ingredient lists, nutrition panels and product photos were not available. They show as "Not yet published" rather than being invented. Add them in `src/data/products.ts` when the brand supplies them.

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check, build, sitemap/robots, prerender all routes into dist/
npm run preview      # serve dist/ on http://localhost:4173
npm run test:e2e     # with preview running: 128 checks (routes × 3 widths, links, forms, menu, keyboard, SEO files)
```

Requirements: Node 18+. `npm run build` prerenders every route with Chromium: a local Playwright install if present, otherwise `@sparticuz/chromium` (Linux build hosts such as Vercel). If neither can start, prerendering is skipped and the site still works as an SPA. Use `npm run build:fast` to skip prerendering.

## Environment variables (`.env`, see `.env.example`)

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Canonical domain for meta tags, Open Graph and sitemap (default `https://www.nowa-pro.com`) |
| `VITE_FORM_ENDPOINT` | Optional JSON POST endpoint for the enquiry form (Formspree, a serverless function, etc.). Without it, submitting opens the visitor's email app pre-filled to `support@nowastore.com`. |
| `VITE_NEWSLETTER_ENDPOINT` | Optional JSON POST endpoint for newsletter sign-ups (same fallback). |

No backend is required: the site is static, and forms either post to your endpoint or hand off to email.

## Deploy

- **Vercel:** import the folder; `vercel.json` is included (clean URLs, SPA fallback, immutable asset caching). Build command `npm run build`, output `dist`.
- **Netlify:** `netlify.toml` is included.
- **Any static host / CDN:** upload `dist/`. Serve `/<route>/index.html` for `/<route>` and fall back to `/index.html` for unknown paths.

Old nowa-pro.com URLs (`/products`, `/our-story`, `/blog`, `/learn/truth-be-told/:slug`, `/faq-policies`, `/contact-us`, `/cart`, …) redirect in-app to their new pages. For SEO, also add 301s at the host level.

## Structure

```
src/
  config/site.ts          brand, contact, commerce rules, env-driven endpoints
  data/products.ts        8 verified products (null = not yet published)
  data/content.ts         ingredients, principles, FAQ, policies, story, articles
  components/
    layout/               Header (sticky, hide-on-scroll, mobile menu), Footer, Newsletter, Loader, Layout (page transitions)
    home/                 Hero, Manifesto, BrandStory, Collection (horizontal pin), Principles, NeverList, IngredientLab, Quality, JournalTeaser, FaqPreview, Closing
    three/                HeroScene, IngredientScene, procedural objects (jar, pouch, bar, almonds, oats, honey, protein powder), studio lighting, LazyScene loader
    product/ProductVisual  original SVG packaging renders (placeholder for photography)
    ui/                   Split (masked text reveal), Cta, Accordion, PageHero
  hooks/useScrollFx.ts    declarative GSAP reveals via data-attributes (data-split / data-fade / data-stagger / data-mask / data-parallax)
  lib/                    SEO (Helmet + JSON-LD), Lenis smooth scroll, GSAP setup, form validation/submission
  pages/                  Home, Collection, Product, Ingredients, Story, Journal, Article, Faq, Contact, Policy, NotFound
scripts/                  routes, postbuild (sitemap/robots), prerender, smoke-test
```

## Performance & accessibility notes

- 3D loads lazily after first paint, only when near the viewport, and only on devices with hardware WebGL (not Save-Data, not software renderers, not very low-end CPUs). Others see the illustrated SVG composition. Add `?force3d` to the URL to force it.
- Every page is prerendered with its own title, description, canonical, Open Graph and JSON-LD (Organization, Product, FAQPage, Article, BreadcrumbList). `sitemap.xml` and `robots.txt` are generated at build.
- Fonts are self-hosted (Fraunces + Manrope) with above-the-fold preloads; layout shift measured at 0.
- `prefers-reduced-motion` disables smooth scrolling, reveals, the intro and 3D motion.
- Keyboard: skip link, focus styles, arrow-key ingredient tabs, accessible accordion, Escape closes the menu.
- Lighthouse (local, simulated): SEO 100, Best Practices 100, Accessibility 96–97; Performance 100 desktop / 86 mobile on product pages, 81 desktop / ~67 mobile on the animation-heavy home page.

## Before launch (needs the brand)

1. Real product photography → replace `ProductVisual` usage or add `images` to products.
2. Price, pack sizes, variants, full ingredient list, nutrition, usage per product.
3. Confirm phone number (`siteConfig.contact.phoneVerified`), "10K+ customers", certifications behind "certified / organic / non-GMO / lab tested".
4. Full Privacy, Terms, Cookie, Shipping and Returns text (`src/data/content.ts → policies`).
5. Full journal article text (only outlines are included).
6. Resolve the inconsistencies listed in `docs/RESEARCH.md §5`.
7. If online checkout returns, reconnect cart/checkout to the commerce API and replace the "Enquire to order" CTAs.

Visual assets: no logos, photos or images from nowa-pro.com or third parties are used. The wordmark, packaging renders, 3D objects and textures are original and generated in code.
