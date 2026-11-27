# CONTENT INVENTORY — source → new site

Each row: original content (source location) → where it lives in the redesign. "Rewritten" = new original copy that keeps the same facts. "Kept" = factual text kept as-is (FAQ answers, policies, contact details).

## Global
| Source | New site |
|---|---|
| Title "Nowa Pro \|\| Where health meets taste" | Brand line "Where health meets taste" kept in hero eyebrow + default meta title. Every route gets its own title & description. |
| Logo PNG | Replaced by original typographic wordmark (SVG, `components/brand/Wordmark.tsx`). |
| Nav: Home, Our Story, Products, Blog, FAQ, Contact | Nav: Collection, Ingredients, Story, Journal, FAQ, Contact (+ Enquire button). All original destinations kept. |
| Login / Cart icons | Removed while the commerce backend is suspended; replaced by "Enquire" flow (no dead buttons). Reconnection notes in README. |
| Newsletter "Stay in the loop…" | Footer "The Nowa letter" — rewritten, same promise (launches, nutrition tips, offers). Validated form. |
| Footer value strip (Fast Delivery / Authentic Ingredients) | Rewritten into footer promise row. |
| © 2024 Nowa Nutrition | "© Nowa Nutrition" with current year. |
| Privacy / Terms / Cookies → `/` (missing) | Real pages at `/policies/privacy`, `/policies/terms`, `/policies/cookies` containing only verified statements + clear "full text pending" notice. |

## Home `/`
| Source section | Original text (abridged) | New section |
|---|---|---|
| Hero | Redefining what "Good Food" should be. / We're a food brand built on transparency | **Cinematic 3D hero**: "Good food, declared in full." Sub: transparency promise. CTAs: Explore the collection / Our story. |
| Statement | We make real food. Food so clean, we declare each and every ingredient, proudly, upfront. | **Manifesto** scroll-reveal line. |
| Problem | "Healthy" food isn't always healthy. "High protein" isn't always high quality. Labels? Mostly confusing. So we decided to fix it. | **Manifesto** — three pinned statements that resolve into "So we fixed it." |
| Our Mission | Honest Food. Honest Nutrition. Founding story; 4 differentiators | **Brand story** editorial split with masked visuals; differentiators as numbered list. |
| Why Nowa (6 cards) | Complete Transparency, Lab Tested, Real Ingredients, Performance Focused (25g protein per serving), Taste That Works, For Real People | **Principles** — horizontal editorial index (no card grid), rewritten copy. |
| Product carousel (6) + Product Range (4) | see PRODUCT_CATALOG | **Collection** — featured 4 with full verified details; other 4 as "Also in the range". Each → detail page. |
| Quick View | Modal with product info | Replaced by full detail pages + hover reveal. |
| What We Don't Use (6) | Artificial sweeteners, fillers & binders, trans fats, artificial colors, GMO, chemical additives | **The "Never" list** — typographic strike-through reveal. |
| Know Your Ingredients (4) | Oats, Plant protein blend, Raw honey, Roasted almonds + benefits | **Ingredient lab** — interactive 3D compositions, verified bullets only. Also full `/ingredients` page. |
| Nutrition Insights (3 Mar 2024 articles) | Articles do not exist | Replaced by **Journal** teaser showing the 2 real articles. |
| Eat Better. Not Perfect. + trust strip | 30-Day Money Back · Lab Tested & Certified · Free Shipping Over $50 | **Closing CTA** "Eat better. Not perfect." kept (brand line). Trust row: 30-day satisfaction guarantee, third-party tested batches, COD available. "$50 free shipping" dropped (see RESEARCH §5). |
| Testimonials | None on source | **Not created** (no authentic testimonials available). |

## Our Story `/our-story` → `/story`
| Source | New |
|---|---|
| "Crafted for disciplined routines and elevated daily rituals." | Kept as hero line (brand line). |
| "Nowa began as a simple promise…" | Rewritten lead paragraph, same facts. |
| Quote "Performance should feel luxurious when the details are done right." | Kept as pull quote. |
| 10K+ customers · Lab tested quality | Stats row (flagged in config for confirmation). |
| Clean Ingredients / Customer First / Transparent Commerce / Everyday Performance | Four chapters, rewritten. |
| Mission + founding story (home) | Merged into Story chapter "Why Nowa exists". |

## Products `/products` → `/collection`, `/collection/:slug`
All 8 products have detail pages: hero visual (illustrative render), description, highlight, verified features, named components, ingredient section (verified spotlight items only where the product's own copy names them), specifications table showing "Not yet published" for pending fields, storage & shelf life (FAQ), allergens note, enquiry CTA, related products.

## Blog / Learn → `/journal`, `/journal/:slug`
| Source | New |
|---|---|
| Eat smarter. Know better. + intro | Journal header, rewritten. |
| Filters All/Protein/Nutrition/Fitness | Filter chips (only categories that have articles are enabled). |
| How to Choose Protein Powder in India (15 Aug 2026, 10 min) | Article page: original summary + outline of the topics covered; full editorial text to be migrated from the brand's CMS (not copied). |
| How Much Protein Do You Actually Need in a Day? (14 Aug 2026, 8 min) | Same treatment. |
| No fear. No food myths. Just better information. | Kept as Journal closing statement. |

## FAQ / Policies `/faq-policies` → `/faq`
FAQ answers kept (factual), lightly edited for grammar only:
1. Vegan? — Yes, 100% plant-based; pea and rice protein blends; sweeteners from natural sources. *(flagged: honey)*
2. Contaminant testing? — Every batch third-party tested for heavy metals, pesticides, microbial contaminants.
3. Returns? — 30-day satisfaction guarantee, full refund.
4. Storage? — Cool, dry place away from direct sunlight; fresh up to 12 months from production date.
5. International shipping? — Ships to most countries; times/costs vary by location.
6. Allergies? — Contains nuts (almonds, peanuts); review full ingredient list; allergens labelled.
7. Minimum order? — ₹400.
8. COD charge? — Extra ₹50.
9. Order without login? — Browse and add to cart without login; login required at checkout.
Policies: Shipping (24–48 h processing, pincode-based dispatch), Cancellation (before dispatch confirmation), Privacy (phone & profile data used only for account and order management) → each also gets a page under `/policies/*`.

## Contact `/contact-us` → `/contact`
Email support@nowastore.com · Hours Mon–Sat 9:00 AM–7:00 PM · Phone hidden until confirmed. Enquiry form (name, email, 10-digit Indian mobile, topic, product, message) with validation; product pre-selected from product pages. Sends to `VITE_FORM_ENDPOINT` when configured, otherwise opens a pre-filled email to the support address.

## Not carried over
Cart, OTP login, checkout, orders, profile, address book, wishlist — their backend is suspended. Documented as a reconnection task.
