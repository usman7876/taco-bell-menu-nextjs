# Taco Bell Menu — QA Report (Phases 4–10)

Date: 2026-11-20
Build verified by the coordinator after the three parallel tracks (data, scaffold, SEO/supporting) completed.

## Commands run (coordinator, integration pass)

- `npm run lint` — PASS, exit 0
- `npx tsc --noEmit` — PASS, exit 0
- `npm run build` — PASS, exit 0, `✓ Compiled successfully`, 146 static pages generated
  - One benign warning only: `Unknown at rule: @theme` in `app/globals.css` (Tailwind 4 compiles it; build exits 0)
- Live smoke test: `npx next start -p 3101`, then `curl` checks (server stopped afterwards with `fuser -k 3101/tcp`)

## Results

| Check | Result |
|---|---|
| Build (146 pages) | PASS — 110 item pages (SSG), 16 category pages, plus homepage, menu, deals, nutrition, country, search/compare (dynamic), 7 supporting pages |
| Lint / typecheck | PASS |
| `/` | 307 redirect to `/us` — PASS |
| `/us` | 200, H1 "Taco Bell Menu" — PASS |
| `/us/menu`, all 16 `/us/menu/[category]` (spot-checked tacos, breakfast, vegetarian-options) | 200 — PASS |
| `/us/item/crunchy-taco`, `/us/item/crunchwrap-supreme` | 200; "Reference price range", "170 cal", "Last verified", BreadcrumbList + FAQPage JSON-LD present — PASS |
| `/us/search?q=taco`, `?q=bean` | 200, matching items returned; `?q=zzzzz` shows "No items" — PASS |
| `/us/compare?ids=crunchy-taco,soft-taco,bean-burrito` | 200, all three items in the comparison — PASS |
| `/us/nutrition`, `/us/deals`, `/us/country` | 200 — PASS; deals page lists Luxe Boxes; breakfast page states 11:00 a.m. at participating locations |
| Supporting pages: /about, /contact, /privacy, /terms, /disclaimer, /editorial-policy, /data-accuracy | 200 — PASS |
| `/sitemap.xml` | 200, 138 URLs (12 static + 16 categories + 110 items), all item URLs now `/us/item/[slug]` — PASS after fix (see below) |
| `/robots.txt` | 200, Allow all, sitemap reference — PASS |
| `/uk`, `/ca`, `/in`, `/uk/menu` | 404 — PASS (no international pages published) |
| Unknown item `/us/item/does-not-exist` | 404 — PASS |
| Banned phrases ("Whether you're looking for…", "Look no further…", "In today's fast-paced world…") | 0 matches in app/lib/components — PASS |
| External links on item page | Links to https://www.tacobell.com/food — PASS |
| Data counts (script-verified from lib/data/menu.ts) | 110 items; 85 with verified calories; 105 with verified price range; 0 with full nutrition (all 7 macro fields); 5 with no verified price; 25 with no verified calories; allergens unverified for all 110 (empty arrays, rendered as "Not verified") |

## Integration fixes made by the coordinator

1. **Sitemap item URLs were wrong**: `app/sitemap.ts` listed items at `/us/menu/[category]/[slug]`, which is not a route. Fixed to `/us/item/[slug]`.
2. **Homepage canonical mismatch**: sitemap listed `/us/` and `lib/seo.ts` mapped "Taco Bell Menu" to `/us/`; the site's canonical is `/us` (Next redirects `/us/` → `/us`). Fixed both to `/us`, and changed internal Home/breadcrumb links from `/us/` to `/us` and the root redirect to `/us`.
3. **A `sed` repair of (2) briefly broke** `${SITE_URL}/us/item/…` and `${SITE_URL}/us/menu/…` in JSON-LD/Open Graph URLs (they became `/usitem/…`, `/usmenu/…`). Caught by grep and repaired with a precise Python replacement; verified afterwards — no `/us[a-z]` URLs remain in app/lib/components.
4. Re-ran lint, typecheck and build after all fixes — all PASS.

## NOT tested / known limitations

- **Interactive client controls were NOT driven in a real browser.** Search-as-you-type, filters, sort controls, the compare tray, the mobile menu and the contact-form validation were verified by code inspection and by server-rendered HTTP responses only. A live-browser pass (keyboard navigation, focus order, mobile layout visually) still needs to be done before launch — the scaffold agent's "live smoke test" was also `curl`-based, not a browser test.
- **Allergens: unverified for all 110 items.** Pages correctly show "Not verified" (never "allergen-free"), but this is the biggest data gap; Phase 5 follow-up should read Taco Bell's allergen file item by item.
- **Full nutrition: 0 of 110 items** have all 7 macro fields. Saturated fat and sugar are null for every item; protein/fat/carbs verified for ~20 items, sodium for 9, fibre for 1 (see `lib/data/DATA_NOTES.md`).
- **Calories unverified for 25 items** (including all 12 combos and all 8 party packs, whose totals are published only as ranges and are stored in `servingInfo`).
- **Prices unverified for 5 items** (Cantina Chicken Quesadilla, Crunchwrap Dipper, Supreme Nacho Fries, Power Menu Bowl – Chicken, Pineapple Dragonfruit Dream Refresca).
- **No SEO tool is connected** — no traffic, ranking or keyword-volume figures are claimed anywhere.
- **No domain bought, nothing deployed.** Placeholder URL is `https://tacobellmenu.example`. See `DEPLOYMENT.md` for Vercel steps.
- **Images:** no photographs at all — item pages use a CSS initial block. This is deliberate (no copyrighted/official images, no hotlinking), but real licensed/original photography is still an open decision.

## Image QA batch — 2026-11-21 (visual inspection, 8 images)

Checked 2026-11-21 ~10:40–10:50 PKT by visual inspection of the JPGs in `public/images/items/`.
Previously inspected: ~10 (Baja drinks + Crunchwrap Supreme, Strawberry Dream Refresca — the last was
regenerated as a single glass after it showed a pink drink next to a salad bowl).

### PASS (3) — single dish, correct item, clean background, no text/logo
- `bean-burrito.jpg` — burrito with beans, cheese, salsa, onion
- `cantina-chicken-bowl.jpg` — chicken bowl, rice, beans, cheese, pico, green sauce
- `breakfast-crunchwrap-bacon.jpg` — grilled crunchwrap, egg, bacon, hash browns, cheese sauce

### FAIL (5) — same defect as Strawberry Dream: a fruit drink shown next to a large food bowl/plate,
### the bowl dominates and the drink is secondary. All five need regenerating as a single glass on its own,
### same fix as Strawberry Dream Refresca. Do NOT reuse the bowl composition.
- `brisk-mango-fiesta.jpg` — mango chicken rice bowl dominates; iced mango drink at the side
- `pineapple-dragonfruit-dream-refresca.jpg` — dragonfruit/pineapple salad plate dominates; pink drink at the side
- `mango-peach-agua-refresca.jpg` — salmon salad bowl dominates; orange drink at the side (salmon is not a Taco Bell item)
- `dragonfruit-berry-agua-refresca.jpg` — berry/dragonfruit salad bowl dominates; pink drink at the side
- `strawberry-passionfruit-agua-refresca.jpg` — strawberry/passionfruit salad bowl dominates; pink drink at the side

Pattern: the fruit-drink (Refresca / Agua Refresca / Fiesta) generations interpreted the fruit flavours
as a fruit salad bowl. Other drinks (Pepsi, Baja Blast, freezes, coffees, lemonades) NOT yet visually
checked — the freeze versions of the Refrescas are the most suspect. Running total visually inspected:
~18 of 151 images; 6 defects found, 1 fixed (Strawberry Dream), 5 pending above.

## Image QA batch 2 — 2026-11-21 (visual inspection, 12 drink images, ~11:50–12:05 PKT)

Checked the drinks the first batch flagged as most suspect, plus sodas, tea, coffees and water.
Result: the defect is NOT limited to fruit drinks — it hits almost every drink served in a glass/cup.
Only the slush-freeze cups passed.

### PASS (3) — single cup, drink fills the frame, no bowl/plate
- `pineapple-dragonfruit-dream-refresca-freeze.jpg` — single pink slush cup, fruit garnish on the drink itself
- `wild-strawberry-freeze.jpg` — single pink slush cup, strawberries scattered at the base only
- `mtn-dew-baja-blast-freeze.jpg` — single teal slush cup, ice on top

### FAIL (9) — same bowl defect: a large food bowl dominates, the drink is secondary at the side.
### All nine need regenerating as a single glass/cup/bottle on its own, same fix as Strawberry Dream.
- `pineapple-freeze.jpg` — pineapple/avocado salad bowl dominates; yellow freeze at the side
- `mountain-dew-baja-blast-dirty-soda-freeze.jpg` — shrimp ceviche bowl dominates; blue freeze at the side (shrimp is not a Taco Bell item)
- `tropicana-original-lemonade.jpg` — chickpea grain bowl dominates; lemonade glass at the side
- `lipton-unsweetened-iced-tea.jpg` — chicken/hummus bowl dominates; iced-tea glass at the side
- `regular-iced-coffee.jpg` — chickpea/avocado bowl dominates; iced-coffee glass at the side
- `pepsi.jpg` — gnocchi/tomato bowl dominates; cola glass with straw at the side (gnocchi is not a Taco Bell item)
- `mtn-dew-baja-blast.jpg` — sweet-potato/chickpea bowl dominates; teal soda glass at the side
- `premium-hot-coffee.jpg` — grain bowl dominates; black coffee cup at the side
- `aquafina-bottled-water.jpg` — falafel/hummus bowl dominates; water bottle at the side

Revised pattern: the generator defaulted to a "drink + food bowl" composition for most drink prompts,
whatever the drink. The slush-freeze cups escaped it, probably because the frozen drink itself fills
the frame. Do NOT assume the remaining ~19 unchecked drink images are fine — Diet/Cherry/Zero Pepsi,
MTN DEW variants, dirty sodas, iced/Cinnabon coffees, dirty lemonade and the drinks party pack share
the same prompts and are highly suspect. Check them all before regenerating, so the fix is one batch
and one redeploy, not two. Running total visually inspected: ~30 of 151 images; 15 defects found,
1 fixed (Strawberry Dream), 14 pending (5 from batch 1 + 9 above).
