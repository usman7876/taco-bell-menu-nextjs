# Taco Bell Menu — Data Notes

Verification date: **2026-11-20**. All prices are ranges (priceMin/priceMax) because
Taco Bell restaurants are franchised and set their own prices; there is no single
national price. Ranges span the lowest and highest prices observed across the
sources below. Where only one store observation existed, priceMin and priceMax are
equal and the item is marked `secondary` with the single-store source.

## Price-note dates — 20 Nov → 26 Nov 2026 (26 Nov 2026)

**What changed:** the `priceNote` on **139 of 164 records** was updated from
"as listed on tacobell.com, 20 Nov 2026" to "26 Nov 2026". The date in the
note records when the reference price was listed, and the prices were
re-confirmed in the 26 Nov 2026 full-menu re-check (re-extraction from the
19 official category pages, saved as `OFFICIAL_MENU_EXTRACTION_2026-11-26.json`,
151 items).

**Method:** `scripts/update-price-note-dates.mjs` (kept in `scripts/` for
re-use). An item's note was updated only if it appears in that 26 Nov
extraction **with a matching price** — the extraction price falls inside the
item's `[priceMin, priceMax]` range in `lib/data/menu.ts`. Matching is by
normalised name (case, punctuation and ®/™ ignored), falling back to the
slug in the extraction item's official URL. The script edits only the
`priceNote` line of each qualifying record — no prices, calories or other
fields were touched. Re-running it is safe: already-updated records are
reported and skipped.

**Counts (164 records total):**
- 139 notes updated to 26 Nov 2026 (137 matched by name, 2 by URL slug;
  no item in the extraction had a price that disagreed with the data).
- 4 notes already said 26 Nov 2026 before this change — untouched.
- 7 notes left at 20 Nov 2026 — these items are **not** in the 26 Nov
  extraction, so their prices were not listed on 26 Nov and the 20 Nov
  date stays correct: Black Bean Grilled Cheese Burrito
  (`black-bean-grilled-cheese-burrito`), Nachos BellGrande
  (`nachos-bellgrande`), Cantina Chicken Bowl (`cantina-chicken-bowl`),
  MTN DEW Baja Midnight (`mtn-dew-baja-midnight`), MTN DEW Baja Midnight
  Dirty Soda (`mountain-dew-baja-midnight-dirty-soda`), MTN DEW Zero
  (`mtn-dew-zero`), Taco and Burrito Cravings Pack
  (`taco-and-burrito-cravings-pack`). These are off-menu items kept for
  reference (`onOfficialMenu: false`).
- 14 records have no price note at all — nothing to update. 4 of them have
  no price at all (`cantina-chicken-quesadilla`, `crunchwrap-dipper`,
  `supreme-nacho-fries`, `power-menu-bowl-chicken`); the other 10 carry a
  price but no note (`cheesy-double-beef-burrito`,
  `value-cheesy-double-beef-burrito`, `crispy-chicken-crunchwrap`,
  `cheesy-street-chalupas-steak`, `cheesy-street-chalupas-chicken`,
  `caramel-apple-empanada`, `milk-bar-birthday-cake-empanada`,
  `mtn-dew-baja-midnight-zero-sugar`, `aquafina-bottled-water`,
  `build-your-own-luxe-cravings-box`).

**Also fixed the same day (26 Nov 2026):** Discovery Luxe Box
(`discovery-luxe-box`) — its `servingInfo` wrongly said
"1,140-1,420 calories"; the 26 Nov official extraction says 1430–1710,
matching its `calorieRange`, so the serving text now reads
"1,430-1,710 calories". And MTN DEW Baja Midnight Zero Sugar
(`mtn-dew-baja-midnight-zero-sugar`) — its description and servingInfo
quoted "5-10 calories" from ChainMenus (a secondary mirror, not an
official source); the figure was removed from both texts, calories stay
`null` ("Not verified").

## Correction — full nutrition (20 Nov 2026)

**All protein, fat, saturated fat, carbohydrate, fibre, sugar and sodium values
were removed from the data on 20 Nov 2026.** Thirty items previously carried
partial macro values taken from third-party nutrition mirrors (ChainMenus,
findfoodmenu, menupricebook, Snackology, gymmacros). Those mirrors are not
sources this site accepts: Taco Bell's own menu data publishes calories only,
and its full nutrition table is a third-party (Nutritionix) widget, which this
site does not use as a source. The per-category notes further down this file
that still say protein/fat/carbs/sodium were "verified" for named items are
**superseded by this correction** — those values are gone from the data and
pages show "Not verified" for every macro. Only calories are published per
item, from Taco Bell's own listings. Nothing was replaced with an estimate.

## Nutrition and allergens — filled from Taco Bell's Nutritionix data (26 Nov 2026)

**Source (approved by Muhammad 26 Nov 2026):** Taco Bell's own nutrition
table, published through Nutritionix and linked from tacobell.com:
- Nutrition table: https://nutritionix.com/taco-bell/menu/premium (linked from
  https://www.tacobell.com/nutrition/info) — per-item calories, total fat,
  saturated fat, trans fat, cholesterol, sodium, total carbohydrates,
  dietary fibre, sugars, added sugars, protein (557 rows).
- Per-item labels (allergens + full ingredient statement):
  https://nutritionix.com/taco-bell/menu/view-label/item/&lt;id&gt;/notFromAllergenPage
  (or /ingredient/&lt;id&gt;/ for fountain drinks) — linked from
  https://www.tacobell.com/nutrition/allergen-info. Each label lists all 11
  allergens as "contains" or "doesn't contain", with the source ingredients
  for each contained allergen.
- Full extraction saved as NUTRITIONIX_EXTRACTION_2026-11-26.json (table
  rows, labels, match decisions).

**Coverage: 98 of 152 unique dishes (110 of 164 entries)** now have verified
nutrition + allergens: tacos 7/9, burritos 11/12, quesadillas 3/5,
specialties 11/12, crunchwraps 2/4, chalupas 4/4, nachos 4/5, bowls 1/3,
breakfast 11/12, sides 5/8, desserts 4/5, drinks 32/39. Combos 0/19 and
party packs 0/12: Nutritionix publishes no combo or pack data at all.
Vegetarian-options and value-menu cross-listings were filled with their
home dish's values.

**Matching rules:** exact name match after normalising case, punctuation,
®/™ and the (V) vegetarian marker; (V) and non-(V) rows carry identical
values. Drink size variants were matched to the row whose calories equal
our verified calories, or to the 20 fl oz row where our serving is
"Medium" (the site's medium = 20 fl oz). 32 entries matched on a name
variant only where our own description and calories confirm it is the same
dish (protein suffix "- Beef", singular/plural, "(regional)" tag, word
order, brand or descriptor words) — each is listed in the extraction file
with its reason. Every filled item carries nutritionSourceUrl (its
Nutritionix label) and nutritionVerificationDate 2026-11-26 in the data,
and item pages link to it under "Sources & verification". `lastUpdated`
was set to 2026-11-26 for the 109 filled entries so the sitemap reflects
the content change; `verificationDate` still records the 2026-11-20
price/calorie check.

**Not filled — 53 unique dishes (see DATA_GAPS_NUTRITION_2026-11-26.csv):**
- 6 calorie conflicts — Nutritionix calories disagree with our verified
  menu calories, so neither macros nor allergens were filled: Cantina
  Chicken Crispy Taco (ours 320, Nutritionix 270), Cantina Chicken Soft
  Taco (260 vs 210), Cantina Chicken Burrito (570 vs 530), Cantina Chicken
  Rolled Quesadilla (650 vs 570), Crunchwrap Dipper (210 vs 270), Cantina
  Chicken Bowl (630 vs 580). The Nutritionix table looks like an older
  snapshot for these; prices and calories were NOT changed.
- 47 not in the Nutritionix table at all: all 19 combos + 12 party packs
  (not published), 7 drinks (Baja Midnight Zero Sugar — no single size;
  Aquafina — not listed; MTN DEW Zero — not listed; Pineapple Dragonfruit
  Dream Refresca Freeze, Pineapple Freeze, Baja Blast Dirty Soda Freeze,
  Wild Strawberry Freeze — no verified calories to pick a size), and 9
  dishes (Sriracha Chicken Crunchadilla, Crispy Chicken Crunchwrap, Chips
  and Guacamole, Cantina Chicken Quesadilla, Power Menu Bowl – Chicken,
  Chili, Nacho Cheese Sauce, Milk Bar Birthday Cake Empanada, Breakfast
  California Crunchwrap — no protein specified, so no variant could be
  picked). No third-party mirror was used for any of these.

**"Less than 1g" values:** 7 filled items publish a macro as "<1g"
(Black Beans and Rice sugar, Hash Brown sugar, Cinnamon Twists fibre,
Cinnabon Delights 2 Pack fibre, Pineapple Dragonfruit Dream Refresca
protein, Nacho Cheese Doritos Locos Tacos sugar, Tropicana Orange Juice
fibre). The data model stores whole numbers only, so those fields are
null and show "Not verified" rather than rounding up to 1g.

**Ingredients:** the full Nutritionix ingredient statement was extracted
for all 97 dishes (saved in the extraction file) but the site's short
editorial ingredient lists were NOT replaced — they stay as they were.

**Allergen notes:** of the 97 filled dishes, 26 contain none of the 11
allergens (mostly drinks) and their pages say so instead of "Not
verified". Across the 97, Milk appears in 70, Gluten 56, Wheat 53, Eggs
35, Soy 29, MSG 3; Fish, Peanuts, Sesame, Shellfish and Tree Nuts appear
in none — consistent with Taco Bell's own statement that peanuts, tree
nuts, fish and shellfish are not used in regular menu items.

## Official-menu reconciliation (20 Nov 2026)

The site was reconciled item-by-item against the official Taco Bell menu as
listed on tacobell.com/food on 20 Nov 2026 (no location selected):
`OFFICIAL_MENU_EXTRACTION_2026-11-20.json` (154 unique items by product code)
and `OFFICIAL_MENU_RAW_2026-11-20.json` (230 category listings), plus a
live-browser pass over tacobell.com/food the same day.

- **154 official items → 86 matched** to site dishes (84 exact name matches +
  2 name variants: "Mountain Dew Baja Midnight™" = site's "MTN DEW Baja
  Midnight"; "Taco & Burrito Cravings Pack" = site's "Taco and Burrito
  Cravings Pack"). Matched items now carry the official item's own
  tacobell.com URL as `sourceUrl` and verification date 2026-11-20.
- **51 official items added** as new dishes (3 burritos, 3 specialties,
  31 drinks, 7 combos, 4 party packs, 3 breakfast). Each has the official
  price as a single reference price (`priceNote` says so), calories from the
  official listing (medium/regular size for drinks; ranges stored in
  `calorieRange`), a description written in our own words from the dish
  name, and an original AI-generated image. See the full list below.
- **17 official listings excluded as extras, not dishes**: 5 $0.00 items
  (Mild, Hot, Fire and Diablo sauce packets, Breakfast Salsa) and 12 paid
  add-ons (Avocado Verde Salsa Sauce Packet, Creamy Sriracha Sauce, Onion
  and Cilantro Blend, Jalapeño Peppers, Reduced-Fat Sour Cream, Creamy
  Jalapeño Sauce, Guacamole, Chipotle Sauce, Avocado Ranch Sauce, Spicy
  Ranch, Red Sauce, Mexican Pizza Sauce).
- **13 site dishes not on the current official menu** (checked 20 Nov 2026):
  Cheesy Double Beef Burrito, Cantina Chicken Quesadilla, Crispy Chicken
  Crunchwrap, Crunchwrap Dipper, Cheesy Street Chalupas – Steak, Cheesy
  Street Chalupas – Slow Roasted Chicken, Supreme Nacho Fries, Power Menu
  Bowl – Chicken, Caramel Apple Empanada, Milk Bar Birthday Cake Empanada,
  MTN DEW Baja Midnight Zero Sugar, Aquafina Bottled Water, Build Your Own
  Luxe Cravings Box. They are kept on the site, flagged
  `onOfficialMenu: false`, and their product pages say so.

### Prices: why the same item shows different official prices

A live-browser pass found the SAME item at DIFFERENT prices — and sometimes
different calories — on different tacobell.com/food category pages in one
visit (no location selected). Examples: Cantina Chicken Burrito $5.89 vs
$6.29; Cheesy Roll Up $1.79/180 cal vs $1.39/170 cal; Soft Taco $2.19 vs
$1.99; Crunchy Taco $2.19 vs $1.99; Chalupa Supreme $4.99 vs $5.79; Cheesy
Gordita Crunch $4.79/500 cal vs $5.79/480 cal; Bean Burrito $2.19/350 cal vs
$1.99/360 cal; Beefy 5-Layer Burrito $3.79/500 cal vs $4.29/490 cal; Nacho
Fries $2.49/320 cal vs $2.89/350 cal. The site footer itself says prices
vary by location/participation. So the extraction file's single price (first
category's value) is NOT treated as the one true price: for those 11 items
the site uses the min–max across the observed listings as the price range
(and a calorie range where calories differed), labelled "as listed on
tacobell.com across categories, 20 Nov 2026 — prices vary by location".
For other matched items the single official price was applied per the
standing rule: inside the existing range → range kept; outside a range →
range extended to include it; single-price item → replaced by the single
official reference price (labelled as such). This validates the site's
price-range model rather than replacing it.

### Calorie changes from the official listing

- Cantina Chicken Crispy Taco 270 → **320**; Cantina Chicken Soft Taco
  300 → **260**; Cantina Chicken Rolled Quesadilla 570 → **650** (the
  earlier "Known conflicts" notes below are superseded for these three).
- Newly verified from the official listing: Cantina Chicken Bowl **630**,
  Mini Taco Salad **280**, Beefy Potato Loaded Griller **480**.
- Combo/box calories are ranges in the official listing and are now stored
  in `calorieRange` (e.g. Classic Luxe Box 820–1,100 cal); party-pack
  calories are per taco (e.g. Taco Party Pack 170 cal per taco).
- The two Double Dipping Burritos and the Sriracha Chicken Crunchadilla
  show **"0 Cal as shown"** on tacobell.com — calories depend on
  customisation, so no number is invented. Phase 1 fix (26 Nov 2026):
  the site no longer repeats "0 Cal"; `calorieRange` now reads
  "Not verified — calories depend on customisation".
- Drink calories are the medium/regular size where the official listing
  gives sizes; `servingInfo` says so. Zero-calorie fountain drinks
  (Diet Pepsi, Pepsi Zero Sugar, MTN DEW Zero, Lipton Unsweetened Iced
  Tea, black coffee) are 0 cal per the official size variants.
- **Meal for 2 is ONLINE EXCLUSIVE** (availability updated).

### Limited-time items (badges seen on tacobell.com, 20 Nov 2026)

Flamin' Hot Mini Taco Salad, Flamin' Hot Grilled Cheese Burrito, Discovery
Luxe Box, Steak & Jalapeño Nacho Fries, Steak Double Dipping Burritos,
Slow-Roasted Chicken Double Dipping Burritos, Sriracha Chicken Crunchadilla,
Strawberry Dream Refresca, Pineapple Dragonfruit Dream Refresca, Pineapple
Dragonfruit Dream Refresca Freeze, Pineapple Freeze.

### Dishes added in this reconciliation (51)

Burritos: Steak Double Dipping Burritos; Slow-Roasted Chicken Double
Dipping Burritos; Black Bean Grilled Cheese Burrito – Black Beans.
Specialties: Sriracha Chicken Crunchadilla; Avocado Ranch Chicken Stacker;
3 Cheese Chicken Flatbread Melt. Drinks: Strawberry Dream Refresca;
Pineapple Dragonfruit Dream Refresca Freeze; Pineapple Citrus Energy;
Strawberry Tropics Energy; Pineapple Freeze; MTN DEW Baja Blast Dirty Soda;
MTN DEW Baja Blast Dirty Soda Freeze; Dirty Soda with Baja Blast Zero
Sugar; MTN DEW Baja Midnight Dirty Soda; Pepsi Dirty Soda; Tropicana
Original Dirty Lemonade; Strawberry Passionfruit Agua Refresca; Mango Peach
Agua Refresca; Dragonfruit Berry Agua Refresca; Wild Strawberry Freeze;
Diet Pepsi; Pepsi Zero Sugar; Cherry Pepsi; MTN DEW; MTN DEW Zero; Mug Root
Beer; Starry; G2 Gatorade Fruit Punch; Tropicana Original Lemonade; Brisk
Mango Fiesta; Lipton Unsweetened Iced Tea; Tropicana Orange Juice; Premium
Hot Coffee; Hot Cinnabon Delights Coffee; Regular Iced Coffee; Iced
Cinnabon Delights Coffee. Combos: Build Your Own Luxe Box; Cantina Chicken
Rolled Quesadilla Combo; Cantina Chicken Crispy Taco Combo; 3 Doritos Locos
Tacos Supreme Combo; Grande Toasted Breakfast Burrito Combo; Breakfast
Quesadilla Combo; Breakfast Crunchwrap Combo. Party packs: Drinks Party
Pack; Meal for 4; Supreme Soft Taco Party Pack; Supreme Variety Taco Party
Pack. Breakfast: Grande Toasted Breakfast Burrito Steak; Breakfast
Quesadilla Steak; Breakfast California Crunchwrap.

### Full nutrition and allergens — still not obtained

**Superseded 26 Nov 2026 — see the Nutritionix section above.** The
official nutrition page (tacobell.com/nutrition/info) is a Nutritionix
searchable table, not a PDF, and its data loads through JavaScript — the
table contents could not be extracted from a text fetch (only the
disclaimer text was reachable), and the allergen page
(/nutrition/allergen-info) is the same kind of interactive Nutritionix
tool. The official menu API data used here carries calories only (plus a
sodium flag), no protein/fat/carbs/sugar/fibre and no per-item allergens.
The ingredient-statements page (/nutrition/ingredients) is the same
Nutritionix iframe, so no ingredient statements could be taken from it
either. So **full nutrition remains 0 items and allergens remain
unverified for every item** — pages keep showing "Not verified". No macro
or allergen value was filled from third-party mirrors (see the correction
at the top of this file).

What the official allergen page itself states (used on the site's allergen
guide, /us/nutrition/allergens): the tool covers Eggs, Fish, Gluten, Milk,
MSG, Peanuts, Sesame, Shellfish, Soy, Tree Nuts and Wheat; peanuts, tree
nuts, fish and shellfish are not used in regular menu items; Taco Bell
does not claim "gluten-free" for any food; Taco Bell was the first
quick-service restaurant to offer AVA-certified vegetarian items.

### Ingredients, contents and customisation (20 Nov 2026)

- Ingredients on item pages are editorial lists derived from Taco Bell's
  own item descriptions where the official menu data gives one (30 distinct
  dishes have an official description in the raw data) and otherwise from
  the dish name and category. They are not full ingredient statements.
  Corrected against official descriptions: Cantina Chicken Crispy Taco
  (three-cheese blend, Creamy Jalapeño sauce, white-corn shell), Cantina
  Chicken Soft Taco (purple cabbage, pico de gallo, Avocado Ranch sauce),
  Cantina Chicken Burrito (no rice or refried beans — Avocado Ranch and
  Creamy Chipotle sauces, lettuce, purple cabbage, pico de gallo),
  Cantina Chicken Bowl (added Avocado Ranch, sour cream, purple cabbage,
  guacamole), Cantina Chicken Rolled Quesadilla (Creamy Chipotle, not
  Creamy Jalapeño), Chalupa Supreme (three-cheese blend, not cheddar
  alone), Hash Brown (removed unverified "canola oil"). Drinks have no
  ingredient list (no official ingredient statement is published for
  them) and show "Not verified".
- **Contents** (`contents` field, shown as "What's inside" on item
  pages): combo and party-pack contents as listed on tacobell.com on
  20 Nov 2026 — 26 items. Combos also include a side and a medium drink.
  Luxe Box contents are not published per box, so they are not listed.
  Meal for 4 lists "Soft Taco" without a count: the official listing text
  is ambiguous on whether it contains 1 or 4 soft tacos.
- **Customisation**: Taco Bell's own menu data marks 175 of 230 listings
  customisable, with a Supreme option on 142 of them. The site's
  "How to Customise" guide (/us/customise) explains Fresco, Supreme,
  protein swaps and add-ons in general terms; per-item customisation
  lists are editorial summaries, not per-item official statements.
  **Date note (27 Nov 2026 audit):** the 175/142 counts and the per-item
  customisation lists stay dated 20 November 2026, and were deliberately
  NOT moved to 26 November. The 26 Nov re-check re-extracted only
  code/name/price/calories/URL (OFFICIAL_MENU_EXTRACTION_2026-11-26.json
  has no `modifiable` field and no customisation data), so it confirmed
  prices, calories and whether each dish was listed — but it did not
  re-check any customisation option. The same applies to the secret-menu
  page's sources line ("menu data last verified 20 November 2026"): its
  combinations are built from those per-item customisation lists, so
  20 November stays correct for them even though the base dishes'
  prices and calories were re-verified on 26 November.
- **Cheesy Roll Up**: previously only a vegetarian/value cross-listing,
  so /us/item/cheesy-roll-up returned 404. A home entry in Specialties
  was added on 20 Nov 2026 (same price, calories and source), so the
  page now exists.
- **Breakfast hours**: "served until 11:00 a.m. at participating
  locations" is kept. It is corroborated by Taco Bell's own press
  release (PR Newswire, 3 Oct 2022: breakfast "from open – 11 A.M.*",
  "*At participating U.S. locations during breakfast hours") and by
  multiple guides reporting the same 11:00 a.m. cutoff; start times vary
  by location and are not stated on this site.

## Sources actually read

- **Official (tacobell.com/food, tacobell.com/nutrition/info)** — item existence and
  standard builds; used as `sourceType: 'official'`.
- **findfoodmenu.com/taco-bell-menu/** — 136 items, prices and calories checked
  16 Nov 2026 at Taco Bell, 4225 E. Colonial Dr, Orlando, FL 32803. Primary source
  for per-item prices and calories.
- **chainmenus.com/chains/taco-bell/** — US nutrition information, 192 items in
  14 sections, checked 12–14 Nov 2026 against tacobell.com. Source for the
  13 items added 12 Nov 2026 and for protein/fibre highlights.
- **menupricebook.com/menu/taco-bell/** — 109 items, prices checked 1 Nov 2026
  from Taco Bell's own online menu. Cross-check for prices and combo/box calories.
- **menu-info.com, menuexplore.com, thepricer.org, menuattacobell.com,
  listofmacros.com, handychefdom.com, knowmenuprices.com** — cross-checks for
  price ranges, breakfast prices/calories and protein/fat/carb/sodium values.
- **piratesandprincesses.net / Snackology (via theomnicosm.com)** — reporting on
  the 12 Nov 2026 launch (Cheesy Street Chalupas, Flamin' Hot items, Steak &
  Jalapeño Nacho Fries) with single-store prices.

## Per-category notes

### Tacos (9 items)
Sources: findfoodmenu (Orlando), menupricebook, ChainMenus.
Verified: prices and calories for all 9. Protein/fat/carbs verified for Crunchy,
Soft, Crunchy Supreme, Doritos Locos and Doritos Locos Supreme; sodium verified
for Crunchy and Crunchy Supreme only. Cantina Chicken Crispy Taco calories:
ChainMenus (official nutrition mirror) says 270; one secondary guide says 360 —
270 used, discrepancy noted here. Not verified: saturated fat, fibre, sugar and
most sodium values; per-item allergens (left empty).

### Burritos (9 items)
Sources: findfoodmenu, menupricebook, ChainMenus, Snackology.
Verified: prices and calories for all 9, including the returning Flamin' Hot
Grilled Cheese Burrito (720 cal, 12 Nov 2026 nutrition update). Protein/fat/carbs
verified for Bean, Cheesy Bean and Rice, Beefy 5-Layer and Burrito Supreme;
sodium verified for Beefy 5-Layer and Burrito Supreme. Not verified: saturated
fat, fibre, sugar, most sodium; per-item allergens.

### Quesadillas (5 items)
Sources: findfoodmenu, ChainMenus.
Verified: calories for all 5. Price NOT verified for Cantina Chicken Quesadilla
(priceMin/priceMax null — one guide said "check locally"). Cantina Chicken
Rolled Quesadilla calories: ChainMenus says 570 (33g protein); other guides say
650–700 — 570 used as it mirrors the official nutrition table. Protein verified
for Chicken Quesadilla (27g) and Cantina Chicken Rolled Quesadilla (33g).
Not verified: saturated fat, fibre, sugar, sodium; per-item allergens.

### Specialties (7 items)
Sources: findfoodmenu, menupricebook, ChainMenus.
Verified: prices and calories for all 7, including Steak & Jalapeño Nacho Fries
(470 cal, returned 12 Nov 2026). Protein/fat/carbs verified for Mexican Pizza
and Cheesy Gordita Crunch; sodium for Cheesy Gordita Crunch only. Not verified:
full macros for Veggie Mexican Pizza, Doritos Cheesy Gordita Crunch and the
Nacho Fries variants; per-item allergens.

### Crunchwraps (4 items)
Sources: findfoodmenu, menupricebook, ChainMenus.
Verified: Crunchwrap Supreme and Black Bean Crunchwrap Supreme prices/calories;
Crunchwrap Dipper calories (210, new in the 12 Nov 2026 nutrition update) but
NOT its price (null). Crispy Chicken Crunchwrap price verified ($6.99, Orlando)
but calories NOT verified (null). Not verified: full macros except
Crunchwrap Supreme protein/fat/carbs/sodium; per-item allergens.

### Chalupas (4 items)
Sources: findfoodmenu, ChainMenus, Snackology.
Verified: Chalupa Supreme and Black Bean Chalupa Supreme prices/calories;
both Cheesy Street Chalupas (680 cal per 2-pack order, $6.49 single-store
observation, returned 12 Nov 2026). Not verified: full macros except Chalupa
Supreme protein/fat/carbs/sodium; per-item allergens. A standalone Chicken
Chalupa Supreme was deliberately left out: it appears only inside the Supreme
Luxe Box and no standalone price or calories could be verified.

### Nachos (5 items)
Sources: findfoodmenu, menupricebook, ChainMenus.
Verified: prices/calories for Nachos BellGrande, Chips and Nacho Cheese Sauce,
Chips and Nacho Supreme Dip and Chips and Guacamole; Supreme Nacho Fries
calories (550, new 12 Nov 2026) but NOT its price (null). Protein/fat/carbs
verified for Nachos BellGrande and Chips and Nacho Cheese Sauce; sodium for
Nachos BellGrande only. Not verified: full macros for the dips/guacamole;
per-item allergens.

### Bowls (3 items)
Sources: findfoodmenu, ChainMenus, gymmacros (macro cross-check).
Verified: Veggie Bowl price ($9.69) and calories (510) plus fibre (13g);
Cantina Chicken Bowl price ($9.99) but NOT its calories (null — no source gave
a figure); Power Menu Bowl – Chicken calories (470) and protein/fat/carbs
(26g/18g/52g) but NOT its price (null). Not verified: saturated fat, sugar,
sodium for all three; per-item allergens.

### Breakfast (9 items)
Sources: knowmenuprices.com (tacobell.com prices as of 31 Oct 2026),
findfoodmenu, menupricebook.
Verified: prices and calories for all 9. Cheesy Toasted burritos are "about
350" calories as a line — 350 used for all three variants. Grande Toasted
burritos are 560–570 as a line — 570 (bacon) / 560 (sausage) used. Breakfast is
served until 11:00 a.m. at participating locations; the Orlando restaurant
checked by findfoodmenu had no breakfast section on its online menu, so
breakfast availability is location-dependent. Not verified: any macros
(protein/fat/carbs/sodium all null — older macro tables conflict with the
current calorie figures, so they were not used); per-item allergens.
Deliberately left out: Breakfast Crunchwrap – California (640 cal, $5.19 in one
guide) — only one source gave it and it would have duplicated the two
Crunchwrap variants already listed; Grande Toasted – Steak and Breakfast
Quesadilla – Steak were also omitted for the same reason (single-source
variants, not needed to cover the category).

### Sides (7 items)
Sources: findfoodmenu, menupricebook.
Verified: prices and calories for all 7. Protein/fat/carbs verified for Black
Beans and Rice only. Not verified: full macros for the rest; per-item allergens.

### Desserts (5 items)
Sources: findfoodmenu, menupricebook.
Verified: prices and calories for all 5. Protein/fat/carbs verified for Cinnamon
Twists only. Not verified: full macros for the rest; per-item allergens.
Caramel Apple Empanada and Milk Bar Birthday Cake Empanada are marked
vegetarian=false only because vegetarian status was not verified — not because
they are known to contain meat.

### Drinks (8 items)
Sources: findfoodmenu, menupricebook, ChainMenus.
Verified: prices and calories for 7 of 8. MTN DEW Baja Midnight Zero Sugar
calories are null: ChainMenus gives a 5–10 range by size, which does not fit a
single-number field. Baja Blast / Pepsi calories are the medium (20 fl oz)
figures (280 / 250); regular fountain servings were 410 / 380 in Orlando —
servingInfo says so. Pineapple Dragonfruit Dream Refresca calories verified
(330, new 12 Nov 2026) but price NOT verified (null). Not verified: full macros
for Freezes/Refrescas; caffeine values (only published for a few drinks);
per-item allergens (not applicable, left empty).

### Vegetarian Options (7 items)
Reuses of AVA-certified items with their own ids/slugs (veg-*). Taco Bell says
its vegetarian items are certified by the American Vegetarian Association and
are lacto-ovo; it also warns they may be fried in the same oil as meat items
and that cross-contact can happen. vegetarian=true only for these verified
items. All other items are vegetarian=false, including some that look
meat-free (e.g. empanadas, hash brown is verified true) — where verification
was absent, false was used rather than guessing.

### Combos (12 items)
Sources: findfoodmenu, menupricebook, menupricesusa.com, retailwire.com.
Verified: price ranges for all 12. Calories are null for all 12: official and
secondary sources publish combos only as ranges (e.g. 700–1,120), which do not
fit a single-number field; the range is recorded in servingInfo. Luxe Box
tiers are reference prices ($5/$7/$9) with observed ranges $5–$7, $7–$9,
$9–$11; Build Your Own observed $6.99–$14.99. Discovery Luxe Box contents
rotate. Not verified: full macros; per-item allergens.

### Value Menu (8 items)
Reuses of Luxe Value Menu items with their own ids/slugs (value-*).
Sources: findfoodmenu (12 items, $1.39–$2.99, Orlando), menuattacobell.com
(launch line-up of 11, Jan 2026).
Verified: prices for all 8; calories for 6 of 8. Mini Taco Salad and Beefy
Potato Loaded Griller calories NOT verified (null — no source gave a figure).
Flamin' Hot Mini Taco Salad (430 cal, $2.49) is new in November 2026 and
verified via ChainMenus and Snackology. Not verified: full macros except
Cheesy Bean and Rice Burrito protein/fat/carbs; per-item allergens.
Deliberately left out: 3 Cheese Chicken Flatbread Melt, Avocado Ranch Chicken
Stacker, Cheesy Fiesta Potatoes (as a value item — it is listed under Sides)
and the Luxe Value chicken items (Sriracha Chicken Crunchadilla, Chicken
Crunchadilla, Crispy Chicken Roll Up) — prices were single-source or the items
duplicate categories already covered; the 8 listed cover the value range.

### Party Packs (8 items)
Sources: findfoodmenu party-pack page (14 items, $4.00–$33.99, Orlando
16 Nov 2026), menuheat.com (national vs Houston vs Chicago prices).
Verified: price ranges for all 8. Calories are null for all 8: sources list
calories per taco/item, not per pack; per-item calories are in servingInfo.
Not verified: full macros; per-item allergens. Deliberately left out: Drinks
Party Pack, Three Drink Theory Kit, Nachos Party Pack, Meal for 4 and Veggie
Meal for 2 — Meal for 4 / Veggie Meal for 2 prices conflicted across sources
($21.39–$25.79 vs $25.00; $15.29 vs $15.00) and the drinks/nachos packs are
drinks or sides rather than taco packs; the 8 listed cover the pack range.

## What was NOT verified anywhere in this file

**Partly superseded 26 Nov 2026:** per-item allergens and full nutrition
are now filled for 98 of 152 dishes from Taco Bell's Nutritionix table —
see the Nutritionix section at the top. The bullets below describe the
state before that fill; the items still unverified are listed in
DATA_GAPS_NUTRITION_2026-11-26.csv.

- **Per-item allergens**: left as `[]` for every item. ChainMenus reports that
  Taco Bell's allergen information covers 190 of 192 items, but per-item
  allergen lists were not read item-by-item in this pass. The page layer must
  render "Not verified" rather than treating an empty list as "allergen-free".
- **Full nutrition (all 7 macro fields)**: 0 items have all seven fields.
  Protein, total fat and carbohydrates are verified for 20 items; sodium for
  9 items; dietary fibre for 1 item (Veggie Bowl, 13g). Saturated fat and sugar
  are null for every item — no source read in this pass gave them per item.
- **Serving weights**: Taco Bell does not publish serving weight in its
  nutrition table (per ChainMenus), so servingInfo gives counts/sizes only.
- **Combo and party-pack total calories**: published only as ranges; stored as
  null with the range in servingInfo.
- **Caffeine**: published only for a few drinks; not stored.
- **Gluten-free status**: Taco Bell makes no gluten-free claims; nothing is
  labelled gluten-free in this file.

## November 2026 new items — included vs omitted

Included (verified in ChainMenus' 12 Nov 2026 nutrition update and/or
Snackology reporting): Cheesy Street Chalupas – Steak, Cheesy Street Chalupas –
Slow Roasted Chicken, Flamin' Hot Grilled Cheese Burrito, Flamin' Hot Mini Taco
Salad, Steak & Jalapeño Nacho Fries, Supreme Nacho Fries, Pineapple Dragonfruit
Dream Refresca, MTN DEW Baja Midnight Zero Sugar, Crunchwrap Dipper.
Omitted (could not be verified in a source actually read): Naked Chicken
Chalupa (ChainMenus lists it as no longer on the menu as of November 2026),
Crispy Chicken Nuggets (also listed as removed in November 2026), Cheese
Avalanche Taco Trio and the Cantina Carne Asada test items (test markets only:
Tampa, Nashville, Minneapolis–Saint Paul — not a national US launch item),
Wild Strawberry Freeze (calories 150–190 by size, price not verified in a
source read), Pineapple Dragonfruit Dream Refresca Freeze (210–250 by size,
price not verified).

## Known conflicts between sources (kept, not silently resolved)

- Cantina Chicken Crispy Taco: 270 cal (ChainMenus/official mirror) vs 360 cal
  (one secondary guide). Used 270.
- Cantina Chicken Rolled Quesadilla: 570 cal (ChainMenus) vs 650–700 cal
  (other guides). Used 570.
- Cantina Chicken Burrito: 570 cal vs 620 cal across guides. Used 570.
- Bean Burrito: 360 cal (2026 sources) vs 350 cal (older macro tables). Used 360.
- Soft Taco Supreme: 200 cal vs 210 cal. Used 200.
- Cheese Quesadilla: 440 cal vs 450 cal. Used 440.
- Steak Quesadilla: 500 cal vs 520 cal. Used 500.
- Beefy 5-Layer Burrito protein: 18g vs 19g. Used 18g.
- Burrito Supreme carbohydrates: 51g vs 49g. Used 51g.
- MTN DEW Baja Blast: 410 cal (Orlando regular) vs 280 cal (medium 20 fl oz).
  Used 280 with servingInfo noting the size difference.

## Cross-listings and unique-item counts (fixed 2026-11-20)

`MENU_ITEMS` has 110 entries, but 11 are cross-listings of the same dish in
a second category (same name, same prices and calories, slug prefixed
`veg-` or `value-`): Spicy Potato Soft Taco, Bean Burrito, Cheesy Bean and
Rice Burrito, Chili Cheese Burrito, Cheesy Double Beef Burrito, Veggie
Mexican Pizza, Black Bean Crunchwrap Supreme, Veggie Bowl and Cheesy Roll
Up. There are **99 unique dishes**. Cross-category lists and counts
(full menu, search, nutrition explorer, homepage total) use
`UNIQUE_MENU_ITEMS` / `dedupeItems()` in `lib/data/menu.ts`, which keeps
one entry per dish, preferring the home-category entry. Category pages
still list their own entries, and all 110 item pages still exist.
`DATA_SUMMARY` is computed from the 99 unique dishes: 74 with verified
calories, 94 with a verified price range, 0 with full nutrition.

## After the 20 Nov 2026 official-menu reconciliation

`MENU_ITEMS` now has **161 entries (150 unique dishes)**: the 99 dishes above
plus 51 official items added in the reconciliation (see the section at the
top of this file). `DATA_SUMMARY` is computed from the 150 unique dishes:
**147 with calories or a calorie range, 146 with a verified price** (the 4
without a price are all not-on-the-official-menu items: Cantina Chicken
Quesadilla, Crunchwrap Dipper, Supreme Nacho Fries, Power Menu Bowl –
Chicken), 0 with full nutrition, allergens unverified for all. Homepage
category cards now show a photo (a representative dish image per category).

## After the 26 Nov 2026 Nutritionix fill

`DATA_SUMMARY.withFullNutrition` now counts items with all 7 macro fields
non-null: **98 of 152 unique dishes have verified nutrition + allergens**
(see the Nutritionix section at the top). Items with a "<1g" macro publish
that field as null, so they do not count as full nutrition — 90 dishes have
all 7 macros non-null. The 54 dishes
still unverified are listed in DATA_GAPS_NUTRITION_2026-11-26.csv, plus
Fritos Flamin' Hot (added 26 Nov 2026, not in the Nutritionix table).

## 26 Nov 2026 menu update (official re-check)

First re-check of tacobell.com against the 20 Nov 2026 baseline (extraction
saved as OFFICIAL_MENU_EXTRACTION_2026-11-26.json; the `/food` page no
longer carries full product data, so the re-check used the 19 official
category pages). Applied, per the user's choice of "new dishes and calories
only":
- **Added Fritos Flamin' Hot** ($0.50, 80 cal, sides) — source
  tacobell.com/food/sides/fritos-flamin-hot, verified 26 Nov 2026. Not in
  the Nutritionix table, so nutrition + allergens stay "Not verified".
- **Added Naked Chicken Chalupa** ($5.99, 430 cal, specialties) — source
  tacobell.com/food/specialties/naked-chicken-chalupa, verified 26 Nov 2026.
  Nutrition + allergens filled from the Nutritionix table row and label
  (item 361103): protein 19g, fat 27g, saturated fat 6g, carbs 28g, fibre
  5g, sugar <1g (stored null), sodium 1180mg; allergens Eggs, Gluten, Milk,
  Wheat.
- **Calories filled for the two Double Dipping Burritos** — Steak 600 cal,
  Slow-Roasted Chicken 610 cal, as now published on tacobell.com (the
  Nutritionix rows already listed the same figures, so the earlier
  "calories depend on customisation" note is gone). Prices unchanged
  ($5.99); verification date 26 Nov 2026.
- **NOT touched, per the user's choice:** the 5 items removed from the
  official menu on 26 Nov 2026 (Mountain Dew Baja Midnight, Baja Midnight
  dirty soda, MTN DEW Zero, Nachos BellGrande, Cantina Chicken Bowl) — left
  exactly as listed. No other price or calorie changed (0 price changes in
  the re-check).

## Menu images (added 2026-11-20)

Every unique dish has an original AI-generated illustration at
`public/images/items/<canonical-slug>.jpg`, rendered by
`components/ItemImage.tsx` (with the letter placeholder as the fallback if
an image file is missing or fails to load). These images are original
AI-generated illustrations, not official Taco Bell photos — no official
photos, logos or branding are used anywhere on the site.

## Phase 7 (added 2026-11-26) — meal builder, new filters, changes log

- /us/meal-builder (new page, "Taco Bell Meal Builder"): the visitor types a
  budget in dollars and sees full meals — one main + one side + one drink —
  whose midpoint-price total fits under it. Built only from dishes with a
  verified price; totals are sums of midpoint reference prices, tax not
  included, prices vary by location. Calories shown where verified, "Not
  verified" where not. Most-calorie meals first, 12 shown, with the total
  count. If no meal fits (e.g. under $0.50), the page says so plainly and
  gives the cheapest possible meal total instead of showing an empty page.
  Logic in lib/guides.ts (mealBuilderCombos / mealBuilderDishes), UI in
  components/MealBuilder.tsx. Default budget $5, so the page already shows
  example combinations before anything is typed.
- Menu filters extended (components/MenuBrowser.tsx): an "Under $" amount
  box (dishes whose midpoint reference price is at or under the typed
  amount; URL param `max`) and a "New items only" checkbox (isNew flag, 62
  entries; URL param `new=1`). Both are URL-synced like the existing
  filters, and the existing price bands, calorie bands, vegetarian
  checkbox and sort still work unchanged.
- /us/changes (new page, "Taco Bell Menu Changes"): a dated log of real
  changes only, each with its source in the project records — the 26 Nov
  2026 menu update, the Nutritionix fill, Phases 1–6, the footer fix, the
  delivery page, and the 20 Nov 2026 first extraction. No entry is
  invented. Linked from the homepage under "Latest updates" and from the
  footer. Both new pages are in app/sitemap.ts (lastmod 2026-11-26) and in
  KEYWORD_MAP in lib/seo.ts. No prices, calories or allergens were changed
  in this phase.

## Guide pages (added 2026-11-26)

Seven data-driven guide pages, all computed from the already-verified
figures in this file — no new external data, no estimates, no price,
calorie or nutrition value changed:
- /us/best-value (103 dishes by calories per dollar), /us/lowest-calorie
  (107 by calories), /us/highest-protein (96 by protein per dollar).
- /us/vegetarian-guide (64 dishes flagged vegetarian, grouped by
  category; 55 with verified calories, 9 listed as "Not verified"; drinks
  in their own group — every drink carries the flag. No dish labelled
  vegan: no vegan data is verified).
- /us/breakfast-guide (all 12 breakfast dishes, cheapest first; every one
  has a verified price and calorie figure; served until 11:00 a.m. at
  participating locations, per Taco Bell's own announcement).
- /us/under-5-dollars (89 dishes with a midpoint reference price under
  $5, cheapest first; plus 4 example full meals — taco + side + drink —
  built by adding verified midpoint prices, totals labelled as
  reference-price sums).
- /us/lowest-sodium (98 dishes with verified sodium, lowest first; no
  health claims anywhere — sodium numbers only).
- /us/guides (hub listing all 7 guides plus the allergen guide, customise
  guide and nutrition explorer). Homepage Guides section links to it.
Ranking logic lives in lib/guides.ts; tables use components/GuideTable.tsx.

## Verification dates refreshed to 26 November 2026 (26 Nov 2026)

On 26 November 2026 every entry's `verificationDate` was moved from
2026-11-20 to 2026-11-26, so every category page and item page now shows
"Last verified: November 26, 2026". No price, calorie, allergen or other
figure was changed in this pass — only the check date.

Method (scripted matching against the project files):
- The 26 Nov re-check re-extracted the full official menu from Taco Bell's
  19 category pages into OFFICIAL_MENU_EXTRACTION_2026-11-26.json (151
  items: code, name, price, calories, URL).
- Each of the 164 site entries was matched to that extraction by name
  (normalised: lower-case, trademarks removed, "MTN" read as "Mountain"),
  by official URL slug, or — for one item — by the official name carrying a
  variant suffix ("Black Bean Grilled Cheese Burrito - Black Beans" is the
  site's "Black Bean Grilled Cheese Burrito"; price $5.39 and 680 cal agree
  exactly).
- 145 entries matched (141 still stamped 20 Nov, 4 already stamped 26 Nov:
  the 2 new dishes and the 2 calorie fills). For every matched entry the
  extraction price fell inside the site's reference price range (0 price
  mismatches), and the extraction calories either equalled the site's
  figure (70), equalled its published range (22), fell inside its published
  range (10 — Taco Bell itself lists these items at slightly different
  calories on different category pages, e.g. Crunchy Taco Supreme 190 on
  one page, 190–200 on the site), or matched its per-taco figure (8 party
  packs, e.g. "170 cal per taco"). 35 matched entries carry an official
  "0" for calories and were not calorie-compared: 34 fountain drinks
  (tacobell.com lists 0 calories for every fountain drink, so the figure
  cannot be re-confirmed from the official pages) and the Sriracha Chicken
  Crunchadilla (officially listed at 0 because its calories depend on
  customisation). Their prices were confirmed and their calorie figures
  were left exactly as published on 20 Nov.
- 19 entries matched no extraction row: 14 entries flagged
  `onOfficialMenu: false` (13 dishes, one of them cross-listed twice) plus
  the 5 dishes the 26 Nov re-check found removed from the official menu
  (Nachos BellGrande, Cantina Chicken Bowl, MTN DEW Baja Midnight, Baja
  Midnight Dirty Soda, MTN DEW Zero). Their absence from the full 26 Nov
  extraction is itself the verification event — the re-check confirmed
  they are not listed — so they were stamped 26 Nov too, and the off-menu
  notice on their pages now reads "we checked tacobell.com on 26 November
  2026".
- The 5 removed dishes were NOT flagged `onOfficialMenu: false` in this
  pass: flagging them was deferred by the site owner's earlier instruction
  ("apply only the new dishes and calories"), so they carry
  verificationDate 2026-11-26 (absence confirmed) but do not show the
  off-menu notice. If the owner says "apply all", flag them like the
  other 13.
- The 17 extraction rows with no site entry are all sauces and sauce
  packets (Avocado Ranch Sauce, Chipotle Sauce, Guacamole, sauce packets,
  etc.). Sauces are deliberately excluded from the menu data as add-ons,
  so nothing was added for them.
- Result: 160 entries moved to 2026-11-26 (141 matched + 19
  absent-confirmed); 4 already carried 2026-11-26; 0 entries remain at
  2026-11-20. The catalogue summary date
  (DATA_SUMMARY.verificationDate) was moved to 2026-11-26 as well.
- Price notes still read "as listed on tacobell.com, 20 Nov 2026": they
  record when the reference price range was first listed, not the last
  check; the last-check date is verificationDate.

## January 2027 update (applied 2027-01-02, owner approved full update)
- Source: tacobell.com/food + 16 category pages checked 1 Jan 2027
  (228 listings / 148 unique) and Taco Bell's Nutritionix table
  (page updated 31 Dec 2026, checked 1 Jan 2027). Report:
  MONTHLY_CHECK_2027-01-01.md in the goal hidden_files.
- Prices: single reference price as listed 1 Jan 2027 for every matched
  item (130 entries; 120 price changes vs November ranges), labelled
  "prices vary by location". Calories updated for non-drinks; fountain
  drink calories remain the site's medium-serving convention (official
  cards display large), labelled on category/item pages.
- Added 12 new dishes (176 entries / 164 unique): 3 Soft Tacos Supreme
  Combo, Chalupa Supreme Combo, Luxe Cravings Box, Chicken Enchilada
  Burrito, Quesarito, Ghost Pepper Quesarito, Shredded Beef Nacho Fries,
  Strawberry Horchata Refresca, Vanilla Spiced Horchata Refresca/Freeze,
  Three Drink Theory Kit, Veggie Meal for 2. Original AI illustrations,
  labelled. Nutrition from Nutritionix for 6; allergens Not verified for
  all 12 (nutritionSourceUrl deliberately unset so empty allergen list
  is not read as verified-none).
- Removed: 21 official listings absent vs Dec; 20 site dishes newly
  flagged onOfficialMenu=false and kept for reference (33 unique off-menu
  total), including Discovery/Supreme Luxe Boxes pointing to Luxe
  Cravings Box. Returning items un-flagged (Baja Midnight, Dirty Soda,
  MTN DEW Zero, Build Your Own Luxe Cravings Box; Cheesy Double Beef and
  Supreme Nacho Fries price/calories filled).
- Sauces: January prices, Creamy Sriracha removed, Ghost Pepper Sauce
  added ($0.99, 220 cal, vegetarian flag not claimed).
- Guide rankings/deals/meal-builder now exclude onOfficialMenu=false.
