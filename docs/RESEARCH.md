# RESEARCH — nowa-pro.com

Research date: 27 Nov 2026. Method: the live site was rendered in the project owner's Chrome browser (the site is a client-side React SPA; a plain HTTP fetch only returns an empty shell). Every route declared in the site's JavaScript router was visited, accordions were opened, and the hard-coded data inside the JS bundle (`/assets/index-CSkl5LbW.js`) was read to confirm exact wording.

## 1. Key findings (read first)

1. **The product backend is offline.** The site loads its catalogue, cart, login and orders from `https://nowa-backend-y3ru.onrender.com/api/customer/*`. Opening that host returns *"This service has been suspended by its owner."* As a result:
   - `/products` shows the heading and intro but **zero products**.
   - `/products/:id` shows *"Product not found."*
   - Prices, stock, units, images, variants and per-product ingredient lists **could not be retrieved**. They are recorded as *unavailable*, not invented.
2. The only product facts available are those **hard-coded on the homepage** (hero carousel + "Product Range" section + "Know Your Ingredients" section). These are captured verbatim in `PRODUCT_CATALOG.md`.
3. The source contains **internal inconsistencies** that should be confirmed with the brand before launch (see §5).
4. Several images on the source site are hot-linked from **third-party domains** (Unsplash, and product/article images from other nutrition brands' CDNs). None are reused. The Nowa logo PNG is also not reused; the new site uses an original wordmark.
5. The site does not expose a sitemap.xml or robots.txt (both paths return the SPA shell). No meta description or Open Graph tags exist; every route has the same `<title>`.

## 2. Global elements

| Element | Content |
|---|---|
| Document title (all routes) | `Nowa Pro \|\| Where health meets taste` |
| Brand names used | "Nowa Pro" (title, logo alt), "NOWA" (wordmark/footer), "Nowa" (copy), "Nowa Nutrition" (copyright) |
| Header nav | Home `/`, Our Story `/our-story`, Products `/products`, Blog `/blog`, FAQ `/faq-policies`, Contact `/contact-us`, account icon `/login`, cart icon `/cart` |
| Footer — newsletter | "Stay in the loop" / "Receive product launches, nutrition tips, and limited-time offers crafted for your healthier lifestyle." Email input + Subscribe (form posts to itself via GET; no backend action observed) |
| Footer — value strip | "Fast Delivery — Order updates instantly." · "Authentic Ingredients — Verified clean label products." |
| Footer — Explore | Home, Products, Our Story, Blog |
| Footer — Support | FAQ, Contact, Shipping Info (`/faq-policies`), Returns (`/faq-policies`) |
| Footer — legal | "© 2024 Nowa Nutrition. All rights reserved." Privacy Policy, Terms of Service, Cookies — **all three link to `/` (no pages exist)** |
| Social links | None found |
| Physical address / GST / company registration | None found |

## 3. Route inventory

Routes declared in the router: `/`, `/our-story`, `/products`, `/products/:id`, `/blog`, `/learn`, `/learn/truth-be-told/:slug`, `/faq-policies`, `/contact-us`, `/cart`, `/login`, `/checkout`, `/dashboard`, `/orders`, `/orders/:orderId`, `/profile`, `/address`, `/wishlist`.

### 3.1 Home — `/`
- **Purpose:** brand introduction, product teaser, education teaser.
- **Sections (in order):**
  1. Hero — "Redefining what "Good Food" should be." / "We're a food brand built on transparency" / link "Short story looking of why we exist →" (`/our-story`).
  2. Statement — "We make real food." / "Food so clean, we declare each and every ingredient, proudly, upfront."
  3. Product carousel (← →) — 6 cards linking to `/products`: Protein Powder, Protein Bars, Plant Protein, Jaggery powder, Peanut butter, Edible Plant Protein (taglines in catalogue).
  4. Problem statement — ""Healthy" food isn't always healthy. "High protein" isn't always high quality. And labels? Mostly confusing. So we decided to fix it."
  5. OUR MISSION — "Honest Food. Honest Nutrition." Founding story paragraph + "What makes us different" list (4 items).
  6. WHY NOWA — "Built on Principles, Not Marketing" — 6 principle cards.
  7. PRODUCT RANGE — "Premium Nutrition. Real Results." — 4 product cards with highlight line, 3 features and a **Quick View** button; "Explore Full Range" → `/products`.
  8. QUALITY PROMISE — "What We Don't Use" — 6 exclusions.
  9. FULL TRANSPARENCY — "Know Your Ingredients" — 4 tappable ingredient cards; selected card shows a BENEFITS panel with 4 bullets and a Close button.
  10. KNOWLEDGE BASE — "Nutrition Insights" — 3 article cards (Protein Myths Debunked, Clean Labels: What They Actually Mean, Recovery Foods That Work; dated Mar 2024). **These three articles do not exist as pages**; "Read All Articles" → `/blog`, which lists two *different* articles.
  11. Closing CTA — "Eat Better. Not Perfect." / "Start small. Start today. Your future self will thank you for making the choice now." Buttons: Shop Now (`/products`), Learn More (`/our-story`). Trust strip: "✓ 30-Day Money Back Guarantee ✓ Lab Tested & Certified ✓ Free Shipping Over $50".
- **Media:** logo PNG; `protein-bar.png`, `almonds.png`, `product.png`, `ingredient.png` (first-party generic renders); several Unsplash and third-party-brand images. Floating "Buy Now" link → `/cart`.
- **Interactions:** carousel arrows, Quick View buttons (modal), ingredient selector, newsletter form.

### 3.2 Our Story — `/our-story`
- Heading: "Crafted for disciplined routines and elevated daily rituals."
- Body: "Nowa began as a simple promise: make protein products that feel premium, taste intentional, and fit naturally into real lives without the noise."
- Quote: "Performance should feel luxurious when the details are done right."
- Stats: "10K+ CUSTOMERS", "Lab TESTED QUALITY".
- Four "ABOUT" cards: Clean Ingredients, Customer First, Transparent Commerce, Everyday Performance (text in CONTENT_INVENTORY).
- Media: logo only.

### 3.3 Products — `/products` and `/products/:id`
- Heading "All Products" / "Premium protein essentials presented like a luxury collection, with the same seamless add-to-cart flow."
- Product grid: **empty** (backend suspended). Detail page: "Product not found."
- Fields the frontend expects from the API (from the bundle): `name`/`product_name`, `description`, `price`, `unit`, `stock`, `category`, `image_url`/`images`, `variants`, `flavour`, `weight`, `nutrition`, `ingredients`. Values: unavailable.

### 3.4 Blog / Learn — `/blog`, `/learn`
- Same page on both routes. "NOWA / LEARN — Eat smarter. Know better." Intro: "Straightforward thoughts on protein, nutrition, fitness and everything that helps you make better choices without overcomplicating food."
- Filters: ALL, PROTEIN, NUTRITION, FITNESS (only Protein has articles).
- Featured: "How to Choose Protein Powder in India" (Aug 15 2026, 10 min). Latest: "How Much Protein Do You Actually Need in a Day?" (Aug 14 2026, 8 min). Author: "NOWA".
- Closing: "No fear. No food myths. Just better information." + "Good food. Better choices." → SHOP NOWA.

### 3.5 Article pages — `/learn/truth-be-told/:slug`
- `how-to-choose-protein-powder-in-india` (~9.6k chars). Section headings: why are you buying protein powder; look at protein per serving; read the ingredient list; whey concentrate vs isolate; don't judge by front label; serving size; sugar and carbohydrates; taste; sweeteners; basics of your diet; checklist; which one to buy; the NOWA takeaway.
- `how-much-protein-do-you-actually-need` (~5.2k chars). Headings: what protein does; start with body weight; if you work out; do you need protein powder; spreading protein across the day; how to know if you're getting enough; rest of your diet; the NOWA takeaway.
- Full article text is the brand's editorial copy; it was **not** copied verbatim. The new site carries an original summary + outline and a migration note (see CONTENT_INVENTORY).

### 3.6 FAQ / Policies — `/faq-policies`
- "FAQ / POLICIES — Clear answers, premium presentation." 9 FAQ accordions + 3 policy cards + "Didn't find your answer? Contact Our Team". Verbatim answers in CONTENT_INVENTORY.

### 3.7 Contact — `/contact-us`
- "Talk to the brand team." / "Need help with an order, product recommendation, or bulk purchase inquiry? …"
- EMAIL support@nowastore.com · PHONE +91 90000 90000 · HOURS Mon–Sat, 9:00 AM to 7:00 PM.
- Enquiry form: Full name (text), Email (email), Phone (text, "10-digit mobile number"), Message (textarea), Submit. Form has no action (submits to itself); no confirmation observed.

### 3.8 Commerce routes
- `/login` & `/checkout` (redirects to login): "Login with OTP — Use your mobile number to continue checkout." Phone + Send OTP (API down).
- `/cart`: "Your cart is empty." + Browse products.
- `/wishlist`: "No items saved yet."
- `/dashboard`, `/orders`, `/profile`, `/address`: require login (API down).
- Business rules found in the bundle: **minimum order ₹400**, orders **below ₹280 blocked**, **Cash on Delivery +₹50**, shipping "Calculated at checkout", Login only required at checkout.

### 3.9 Unavailable
- `/products/:id` (no data), Privacy Policy / Terms / Cookies pages (not built on source), sitemap.xml, robots.txt, the three Mar 2024 homepage articles.
- Mobile layout: inspected at desktop width only; source is a Tailwind responsive layout. Not relevant to the redesign since the layout is not reused.

## 4. Business model summary
D2C Indian food/nutrition brand (prices in ₹, pincode serviceability, COD, 10-digit mobile OTP login) selling protein-focused clean-label foods. Positioning: ingredient transparency, no artificial sweeteners/fillers, lab tested.

## 5. Inconsistencies to confirm with the brand

| # | Issue | Handling in new site |
|---|---|---|
| 1 | "Free Shipping Over $50" (USD) vs ₹ pricing everywhere else | Not shown. Shipping copy uses only the ₹ rules. |
| 2 | FAQ "All our products are 100% plant-based" vs Premium Muesli "Real honey" and the "Raw Organic Honey" ingredient | FAQ answer kept but flagged in code (`needsReview`). Honey shown only where the source lists it. |
| 3 | FAQ allergy answer calls peanuts "tree nuts" | Rewritten as "contains nuts (almonds, peanuts)" — no new facts added. |
| 4 | "Jaggery powder — All the protein you need" (tagline duplicated from Protein Powder) | Tagline not reused; detail marked pending. |
| 5 | Minimum order ₹400 (FAQ & checkout) vs a ₹280 hard block in checkout code | Show ₹400 (customer-facing figure). |
| 6 | "30-day money back" / "full refund—no questions asked" vs "Cancellation is allowed before dispatch confirmation" | Both shown in their own context. |
| 7 | International shipping "to most countries" vs Indian pincode serviceability | Shown as stated; flagged. |
| 8 | Phone "+91 90000 90000" looks like a placeholder number | Hidden by default (`siteConfig.contact.phoneVerified = false`). |
| 9 | "Lab Tested & Certified", "Non-GMO verified", "Certified gluten-free", "Organic" — no certifying body or certificate named | Presented as the brand's stated commitments, never as badges/seals. |
| 10 | "10K+ customers" — no source | Shown on Story page as a brand-stated figure; flagged. |
| 11 | Homepage article cards (Mar 2024) do not exist | Not carried over. |
