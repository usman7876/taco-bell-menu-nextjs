# Taco Bell Menu — Content Plan (from taco_bell_keywords_1000.csv)

Built 2026-11-26. Source: `~/workspace/user/files/taco_bell_keywords_1000.csv` (1,000 keyword rows, 0 duplicates, 0 empty rows; search volume and keyword difficulty columns are empty on all rows — priority is by page type and intent, not volume).

**Totals: 798 keywords mapped + 202 ignored = 1,000. 0 unassigned.**

## How the site stores content (Step A findings)

Content is stored as **typed TypeScript data, not Markdown, MDX, or a CMS**. There is no content folder of `.md` files.

- **Menu data:** `lib/data/menu.ts` (2,347 lines) — typed `MenuItem` array (164 entries, 152 unique dishes) plus `CATEGORIES` (16 categories, each with `slug`, `name`, `shortDescription`, `intro`, 2–3 `faqs`). Each item carries `priceMin`/`priceMax` (ranges), `calories` (or `null` = "Not verified"), `nutrition`, `allergens`, `vegetarian`, `sourceUrl`, `verificationDate`, `lastUpdated`. Unverified values are `null`/`[]` and render as "Not verified" — nothing is guessed.
- **Guide rankings:** `lib/guides.ts` — functions that **compute** rankings from `menu.ts` at build time. No numbers hand-typed into guide pages.
- **SEO:** `lib/seo.ts` — `KEYWORD_MAP` (one canonical URL per keyword cluster), `pageMetadata()` helper (title + meta description + canonical + Open Graph/Twitter), `itemMetaDescription()` generated from each item's own data (under 160 chars), JSON-LD builders (`buildWebPageJsonLd`, `buildBreadcrumbJsonLd`, `buildFaqJsonLd`). Rule: FAQPage JSON-LD only on pages that actually render a visible FAQ. Root layout appends the `| Taco Bell Menu` title suffix automatically; pages must not add it themselves.
- **Pages are Next.js App Router files.** A new page is a folder with a `page.tsx` under `app/us/` that calls `pageMetadata({title, description, path, keywords})` and renders its JSON-LD inline. Category pages live at `app/us/menu/[category]/page.tsx` and are driven by the `CATEGORIES` data in `menu.ts`. Item pages live at `app/us/item/[slug]/page.tsx`.
- **URL style:** `/us` (hub), `/us/menu` (full menu), `/us/menu/<category-slug>`, `/us/item/<dish-slug>`, `/us/<guide-slug>` (flat, e.g. `/us/best-value`), `/us/nutrition`, `/us/nutrition/allergens`, `/us/deals`, `/us/customise`, `/us/compare`, `/us/country`, `/us/guides`. No trailing slashes.
- **Sitemap:** `app/sitemap.ts` — lists static pages with **real** `lastmod` dates, all 16 categories, and all item pages (each with the item's own `lastUpdated`). A new page must be added to the `staticPages` array with its real creation date. `/us/search` is deliberately excluded (noindex).
- **What a new page needs:** a `page.tsx` under `app/us/<slug>/`, `pageMetadata()` with title/description/path/keywords, BreadcrumbList + FAQPage JSON-LD where applicable, an entry in `app/sitemap.ts`, and — if it owns a keyword cluster — an entry in `KEYWORD_MAP` in `lib/seo.ts`. No design or code-structure changes.

**Pre-existing issues found (not fixed in this step):** (a) `KEYWORD_MAP` contains "Taco Bell Breakfast" **twice**, pointing at `/us/menu/breakfast` and `/us/breakfast-guide` — a cannibalisation risk worth fixing in Step 2. (b) The keyword map uses a few phrases not in the CSV (e.g. "Taco Bell Menu Guides", "Taco Bell Vegetarian") — the plan below uses CSV keywords only.

## Keyword file summary (Step B)

| Group | Rows | What it is |
|---|---|---|
| Menu items | 160 | 40 named dishes × 4 (name / price / calories / nutrition) |
| Questions (FAQ / long-tail) | 132 | "how much / what is / does / is / can you / how to / why" questions |
| Menu general / modifiers | 128 | Hub-level phrases, modifiers (under $5, vegetarian, secret…), country variants, word-order variants |
| Dietary & nutrition | 85 | Vegetarian, vegan, gluten-free, keto, halal, calories, protein, allergens, kids |
| Info & practical | 73 | Hours, locations, delivery, catering, jobs, franchise, app, gift cards, company info |
| Deals & coupons | 70 | Deals, coupons, promo codes, rewards, Tuesday, happy hour, discounts, gift cards, survey |
| Secret / best / trending | 64 | Secret menu, best items, most popular, discontinued, new/limited-time items |
| Comparisons & recipes | 52 | "Taco Bell vs …" (19), copycat/homemade recipes (26), sauces (5) |
| Local | 36 | "Taco Bell near <city>" — 36 cities, including non-US ones |
| Year-based | 26 | 2026 and 2027 variants of 13 topics |
| Category groups (drinks / sauces / tacos / breakfast / burritos / desserts / sides / specialties / bowls / quesadillas / nachos) | 177 | Per-category item and modifier keywords |

All 1,000 keywords are Taco Bell only. Site is US-only; non-US keywords appear only as "prices in UK/Canada/…" variants.

## Content plan (40 pages)

Status key: EXISTING = page already live at that URL. NEW = proposed page in the site's URL style. † = no exact main keyword exists in the CSV for this page; the listed main is the nearest CSV keyword.

| # | Page title | URL slug | Main keyword | Secondary keywords | Page type | Priority | Internal links to | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | Taco Bell Menu (US): Prices, Calories & Nutrition | /us | taco bell menu | taco bell menu prices; taco bell menu with prices; taco bell full menu; taco bell menu items; taco bell menu list | Brand hub | 1 | /us/menu; /us/deals; /us/nutrition; /us/guides | EXISTING |
| 2 | Taco Bell Tacos Menu — Prices & Calories (US) | /us/menu/tacos | taco bell tacos menu | taco bell tacos crunchy; taco bell tacos soft; taco bell tacos doritos locos; taco bell tacos calories; taco bell tacos vegetarian | Category | 1 | /us; /us/menu; /us/lowest-calorie | EXISTING |
| 3 | Taco Bell Burritos Menu — Prices & Calories (US) | /us/menu/burritos | taco bell burritos menu | taco bell burritos bean; taco bell burritos supreme; taco bell burritos grilled cheese; taco bell burritos cheesy bean and rice; taco bell burritos calories | Category | 1 | /us; /us/menu; /us/best-value | EXISTING |
| 4 | Taco Bell Breakfast Menu — Prices & Calories (US) | /us/menu/breakfast | taco bell breakfast menu | taco bell breakfast burrito; taco bell breakfast prices; taco bell breakfast calories; taco bell breakfast menu hours; taco bell breakfast hours start; taco bell breakfast hours end | Category | 1 | /us; /us/menu; /us/breakfast-guide; /us/hours | EXISTING |
| 5 | Taco Bell Drinks Menu — Prices & Calories (US) | /us/menu/drinks | taco bell drinks menu | taco bell drinks baja blast; taco bell drinks freeze; taco bell drinks prices; taco bell drinks calories; taco bell drinks free refills | Category | 1 | /us; /us/menu; /us/lowest-calorie | EXISTING |
| 6 | Taco Bell Vegetarian Menu — Prices & Calories (US) | /us/menu/vegetarian-options | taco bell vegetarian menu | taco bell menu vegetarian; taco bell vegetarian menu 2026; taco bell vegetarian menu 2027 | Category | 1 | /us; /us/menu; /us/vegetarian-guide | EXISTING |
| 7 | Taco Bell Combos Menu — Prices & Calories (US) | /us/menu/combos | taco bell menu combos | taco bell luxe cravings box; taco bell $5 box; taco bell feast box; taco bell build your own cravings box | Category | 1 | /us; /us/menu; /us/deals | EXISTING |
| 8 | Taco Bell Value Menu — Prices & Calories (US) | /us/menu/value-menu | taco bell menu value menu | taco bell value menu prices; taco bell cravings value menu; taco bell $1 menu; taco bell $2 menu; taco bell $3 menu | Category | 1 | /us; /us/menu; /us/deals; /us/under-5-dollars | EXISTING |
| 9 | Taco Bell Nutrition & Calories (US) | /us/nutrition | taco bell nutrition facts | taco bell nutrition guide; taco bell calorie chart; taco bell calorie menu; taco bell macros; taco bell carb count | Supporting | 1 | /us; /us/nutrition/allergens; /us/lowest-calorie; /us/lowest-sodium | EXISTING |
| 10 | Taco Bell Allergen Information (US) | /us/nutrition/allergens | taco bell allergen menu | taco bell allergen chart; taco bell allergen guide; taco bell nut allergy; taco bell soy allergy; taco bell egg free | Supporting | 1 | /us/nutrition; /us/vegetarian-guide; /us/vegan-guide | EXISTING |
| 11 | Taco Bell Best Value — Most Calories per Dollar | /us/best-value | taco bell best value | taco bell best cheap meals; taco bell cheapest item; taco bell cheapest menu items; taco bell menu cheap | Guide | 1 | /us/under-5-dollars; /us/deals; /us/menu/value-menu | EXISTING |
| 12 | Taco Bell Under $5 — Cheapest Items & Full Meals | /us/under-5-dollars | taco bell menu under $5 | taco bell deals $5; taco bell best items under $5; taco bell menu under $10 | Guide | 1 | /us/best-value; /us/deals; /us/menu/value-menu | EXISTING |
| 13 | Taco Bell Deals & Value Menu (US) | /us/deals | taco bell deals | taco bell coupons; taco bell promo code; taco bell deals today; taco bell taco tuesday deal; taco bell rewards; taco bell happy hour | Supporting | 1 | /us/menu/value-menu; /us/menu/combos; /us/under-5-dollars | EXISTING |
| 14 | Taco Bell Hours — Opening, Closing & Breakfast Times (US) | /us/hours | taco bell hours | taco bell hours today; taco bell open now; taco bell open late; taco bell closing time; taco bell opening time; taco bell drive thru hours | Supporting | 1 | /us/menu/breakfast; /us/delivery; /us | NEW |
| 15 | Taco Bell Delivery — How to Order, Fees & Pickup (US) | /us/delivery | taco bell delivery | taco bell delivery near me; taco bell delivery fee; taco bell order online; taco bell order app; taco bell pickup | Supporting | 1 | /us/hours; /us/deals; /us | NEW |
| 16 | Taco Bell Secret Menu — Items, Hacks & How to Order | /us/secret-menu | taco bell secret menu | taco bell secret menu items; taco bell secret menu hacks; taco bell how to order secret menu; taco bell menu hacks | Supporting | 1 | /us/customise; /us/menu/combos; /us/guides | NEW |
| 17 | Taco Bell Quesadillas Menu — Prices & Calories (US) | /us/menu/quesadillas | taco bell quesadillas menu | taco bell quesadillas chicken; taco bell quesadillas steak; taco bell quesadillas cheese; taco bell quesadillas calories; taco bell quesadillas vegetarian | Category | 2 | /us; /us/menu; /us/highest-protein | EXISTING |
| 18 | Taco Bell Specialties Menu — Prices & Calories (US) | /us/menu/specialties | taco bell specialties menu | taco bell specialties mexican pizza; taco bell specialties chalupa; taco bell specialties gordita; taco bell specialties calories; taco bell specialties vegetarian | Category | 2 | /us; /us/menu; /us/best-value | EXISTING |
| 19 | Taco Bell Chalupas Menu — Prices & Calories (US) | /us/menu/chalupas | taco bell specialties chalupa † | taco bell best chalupa | Category | 2 | /us; /us/menu; /us/lowest-calorie | EXISTING |
| 20 | Taco Bell Nachos Menu — Prices & Calories (US) | /us/menu/nachos | taco bell nachos menu | taco bell nachos supreme; taco bell nachos cheese; taco bell nachos fries; taco bell nachos calories; taco bell chicken nachos | Category | 2 | /us; /us/menu; /us/under-5-dollars | EXISTING |
| 21 | Taco Bell Bowls Menu — Prices & Calories (US) | /us/menu/bowls | taco bell bowls menu | taco bell bowls chicken; taco bell bowls protein; taco bell bowls calories; taco bell bowls vegetarian; taco bell veggie power bowl | Category | 2 | /us; /us/menu; /us/lowest-calorie | EXISTING |
| 22 | Taco Bell Sides Menu — Prices & Calories (US) | /us/menu/sides | taco bell sides menu | taco bell sides cheesy fiesta potatoes; taco bell sides nacho fries; taco bell sides black beans; taco bell sides prices; taco bell sides calories | Category | 2 | /us; /us/menu; /us/under-5-dollars | EXISTING |
| 23 | Taco Bell Desserts Menu — Prices & Calories (US) | /us/menu/desserts | taco bell desserts menu | taco bell desserts cinnabon delights; taco bell desserts cinnamon twists; taco bell desserts prices; taco bell desserts calories; taco bell desserts delights 12 pack | Category | 2 | /us; /us/menu; /us/lowest-sodium | EXISTING |
| 24 | Taco Bell Vegetarian Guide — Every Vegetarian Dish & Price | /us/vegetarian-guide | taco bell vegetarian options | taco bell best vegetarian items; taco bell vegetarian taco; taco bell vegetarian burrito | Guide | 2 | /us/menu/vegetarian-options; /us/vegan-guide; /us/customise | EXISTING |
| 25 | Taco Bell Breakfast Menu — Prices, Calories & Hours | /us/breakfast-guide | taco bell best breakfast items | taco bell breakfast quesadilla; taco bell breakfast burrito; taco bell breakfast menu 2026; taco bell breakfast menu 2027 | Guide | 2 | /us/menu/breakfast; /us/hours | EXISTING |
| 26 | Taco Bell Lowest-Calorie Items — Ranked by Calories | /us/lowest-calorie | taco bell low calorie menu | taco bell low calorie options; taco bell menu low calorie; taco bell menu under 500 calories; taco bell best low calorie | Guide | 2 | /us/nutrition; /us/lowest-sodium; /us/highest-protein | EXISTING |
| 27 | Taco Bell Highest Protein per Dollar — Ranked | /us/highest-protein | taco bell high protein menu | taco bell high protein; taco bell high protein options; taco bell best high protein; taco bell macro friendly | Guide | 2 | /us/lowest-calorie; /us/nutrition; /us/keto | EXISTING |
| 28 | How to Customise Taco Bell Orders (US) | /us/customise | taco bell fresco style | taco bell how to order fresco | Supporting | 2 | /us/vegetarian-guide; /us/vegan-guide; /us/nutrition/allergens | EXISTING |
| 29 | Taco Bell vs Chipotle — Prices, Calories & Value Compared | /us/vs-chipotle | taco bell vs chipotle | taco bell vs chipotle prices; taco bell vs chipotle calories; taco bell similar restaurants; taco bell alternatives | Supporting | 2 | /us; /us/best-value; /us/nutrition | NEW |
| 30 | Taco Bell Vegan Guide — Vegan Menu, Options & How to Order | /us/vegan-guide | taco bell vegan menu | taco bell vegan options; taco bell vegan items; taco bell vegan burrito; taco bell vegan taco; taco bell menu vegan | Supporting | 2 | /us/menu/vegetarian-options; /us/vegetarian-guide; /us/customise | NEW |
| 31 | Taco Bell Crunchwraps Menu — Prices & Calories (US) | /us/menu/crunchwraps | taco bell best crunchwrap † | — (no other exact CSV keyword for this page) | Category | 3 | /us; /us/menu; /us/best-value | EXISTING |
| 32 | Taco Bell Party Packs Menu — Prices & Calories (US) | /us/menu/party-packs | taco bell menu for party | taco bell family deals; taco bell party pack deals; taco bell menu for family; taco bell menu for a group; taco bell menu for two | Category | 3 | /us; /us/menu; /us/catering | EXISTING |
| 33 | Taco Bell Sauces — Mild, Hot, Fire, Diablo & More | /us/menu/sauces | taco bell sauces menu | taco bell sauces mild; taco bell sauces hot; taco bell sauces fire; taco bell sauces diablo; taco bell sauces prices; taco bell sauces list | Category | 3 | /us/menu; /us/customise; /us/nutrition/allergens | NEW |
| 34 | Taco Bell Lowest Sodium — Dishes Ranked by Sodium | /us/lowest-sodium | taco bell low sodium | taco bell low fat; taco bell healthy options; taco bell healthy menu | Guide | 3 | /us/nutrition; /us/lowest-calorie; /us/keto | EXISTING |
| 35 | Taco Bell Menu Guides — Value, Calories, Protein & More | /us/guides | taco bell menu rankings † | taco bell menu best items; taco bell menu ranked | Hub (guides) | 3 | All 7 guide pages | EXISTING |
| 36 | Is Taco Bell Halal? — Meat, Vegetarian Options & What to Order | /us/halal | taco bell halal | taco bell is taco bell halal; taco bell is taco bell meat halal | Supporting | 3 | /us/vegetarian-guide; /us/vegan-guide; /us/nutrition/allergens | NEW |
| 37 | Taco Bell Keto — Low-Carb Menu, Options & How to Order | /us/keto | taco bell keto menu | taco bell keto; taco bell keto options; taco bell low carb; taco bell keto tacos | Supporting | 3 | /us/nutrition; /us/highest-protein; /us/lowest-sodium | NEW |
| 38 | Taco Bell Catering — Menu, Prices & How to Order | /us/catering | taco bell catering menu | taco bell catering; taco bell catering prices; taco bell catering near me; taco bell menu catering | Supporting | 3 | /us/menu/party-packs; /us/menu/combos; /us/deals | NEW |
| 39 | Taco Bell Discontinued Items — What Left the Menu & Why | /us/discontinued | taco bell discontinued items | taco bell discontinued menu; taco bell discontinued items list; taco bell bring back; taco bell items coming back | Supporting | 3 | /us/menu; /us/guides | NEW |
| 40 | [Item name] — Taco Bell Price, Calories & Nutrition (per dish) | /us/item/<dish-slug> | [item] Taco Bell (per dish, e.g. taco bell crunchwrap supreme) | [item] price; [item] calories; [item] nutrition | Item | 3 | Category page; /us/nutrition; /us/compare | EXISTING |

## Question keywords (132 total)

Not separate pages. Assigned as FAQ items on the pages above — e.g. "how much is a crunchwrap supreme at taco bell" → the Crunchwrap Supreme item page FAQ; "what time does taco bell stop serving breakfast" → /us/breakfast-guide; "does taco bell deliver" → /us/delivery; "is taco bell halal" → /us/halal; "how to order keto at taco bell" → /us/keto.

## Layer 2 gaps

Of the site's 16 categories, 15 have a CSV main keyword. Only **sauces** is missing a page (20 CSV keywords) — proposed as NEW row 33. Note: sauces were deliberately excluded from `menu.ts` as add-on items, so that page needs a fresh official-source check before writing.

## Layer 3 gaps

Missing vs. the brief's list — Hours (row 14), Delivery (row 15), Secret Menu (row 16), Comparisons (row 29, Chipotle first), Halal (row 36), Vegan (row 30), Catering (row 38). Kids Menu is deliberately **not** a page: Taco Bell has no kids menu, so "does taco bell have a kids menu" is answered in the hub FAQ only.

## Ignored keywords — 202 of 1,000

| Reason | Count |
|---|---|
| Local / city pages ("Taco Bell near <city>") — no store-location data, US-only site | 36 |
| Copycat / homemade recipes — off-mission for a menu information site | 26 |
| Jobs / franchise / corporate / stock — not a menu-site topic | 19 |
| Misc no-page (leaked/test menus, Weight Watchers, kosher, pregnancy, customer-service numbers, "coming soon") | 19 |
| Off-menu-site practical topics (reheating, burgers/pizza/soup/beer, "buy sauce/seasoning") | 16 |
| Other "vs" rivals (Del Taco, McDonald's, Wendy's, KFC…) — deferred after Chipotle | 15 |
| Non-US country prices/menus (UK, Canada, India, Australia…) — site is US-only | 14 |
| Subjective / unanswerable questions ("is Taco Bell good?", "why is Taco Bell so cheap?") | 14 |
| Popularity / opinion claims ("most popular", "fan favorites") — site has no popularity data and cannot rank honestly | 11 |
| Kids menu keywords — Taco Bell has no kids menu | 10 |
| Generic location finding ("near me", "store locator") — no locator data | 9 |
| Ingredient refinements with no page ("taco bell menu chicken/beef/steak…") | 7 |
| App support ("app not working", "app login") — site does not cover the app | 6 |
| **Total ignored** | **202** |

Examples: "taco bell near new york", "copycat crunchwrap", "taco bell vs mcdonalds", "taco bell most popular items", "taco bell careers".

## Top 3 NEW pages to build first (all Priority 1)

1. **/us/hours** — "taco bell hours" (36 keywords). Biggest missing intent: opening/closing times, 24-hour and late-night hours, holiday hours, lunch hours. **Data warning:** the site has no verified hours data beyond breakfast until 11:00 a.m. — the page needs a fresh official-source check and must mark anything unverified [NEEDED].
2. **/us/delivery** — "taco bell delivery" (22 keywords). Ordering, delivery fees/minimums, pickup, app ordering, payment methods. **Data warning:** fees and minimums vary by location and delivery partner — check the official source, mark [NEEDED] where unverified.
3. **/us/secret-menu** — "taco bell secret menu" (20 keywords). High-interest, low-competition content. **Rule:** frame as customisation combinations built from real menu items only — never invented items.

## Questions awaiting the user (max 3)

1. **Year for the hub:** the CSV has both 2026 variants (12 keywords) and 2027 variants (14 keywords). The hub title currently has no year. In Step 2, should the hub title/meta use **2026 or 2027**?
2. **Sauces page:** sauces were deliberately excluded from `menu.ts` as add-on items. Build the sauces page from a fresh official-source check, or **drop it** from the plan?
3. **Comparisons:** the plan proposes **Chipotle only** first. Should the first batch also include Del Taco and McDonald's, or keep it to Chipotle and do the rest later?

## Status

Step 1 done 2026-11-26. No site files changed. Awaiting the user's "Next" (and answers to the 3 questions) before Step 2 — one page per reply.
