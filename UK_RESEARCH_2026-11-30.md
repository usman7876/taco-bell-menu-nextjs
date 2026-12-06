# Taco Bell UK — official-site research

Checked: 2026-11-30, via live browser inspection of https://www.tacobell.co.uk/
(Bare https://tacobell.co.uk fails DNS in that browser; use the www address.)

## Headline finding

The official UK menu publishes **item names and descriptions only — NO prices
and NO calories on any menu category page or product page**. Prices are not
shown anywhere on the site. Calories exist only in a separate embedded
nutrition table (Nutritionix), not on the menu pages.

## How the menu is published

- WordPress site, server-rendered static HTML. Category item lists are in the
  initial HTML; no client-side fetch needed.
- No menu JSON/XHR API exposed or linked; no menu PDF. The WordPress REST
  root (https://www.tacobell.co.uk/wp-json/) responds, but no public
  menu-products endpoint was found. A fan guide should parse the HTML
  category/product pages, not rely on an API.
- Category pages: https://www.tacobell.co.uk/category/<slug>/
- Product pages: https://www.tacobell.co.uk/products/<slug>/?category=<slug>
  (e.g. crispy-chicken-burrito). Product pages show description +
  fillings/ingredients + ORDER NOW heading; no price, no calories, no "£"
  anywhere on a product page.
- Only £ figures on the homepage were in the Instagram feed (promotions, not
  menu prices): £2 Crunchy Taco + beer on Taco Tuesday; free Uber Eats
  delivery on Taco Tuesday over £10 (until 30 Nov 2026).

## Categories — 14

Homepage initially shows 6 tiles; "VIEW FULL MENU" reveals all 14.
There is NO separate "New" category (NEW is a badge) and NO "Meatless"
category (nearest is "Vegetarian"). "Cravings Value Boxes" does not exist as
named — the actual category is "Cravings Value" (slug value-menu).

1. Crispy Chicken — /category/crispy-chicken/ (9 entries)
2. Fries — /category/fries/ (4)
3. Fan Favourites — /category/fan-favourites/ (11)
4. Meals — /category/meals/ (21)
5. Tacos — /category/tacos/ (5)
6. Burritos — /category/burritos/ (8)
7. Specialities — /category/specialities/ (8)
8. Sides — /category/sides/ (16)
9. Desserts — /category/dessert/ (singular slug; /category/desserts/
   redirects to homepage) (8)
10. Drinks — /category/drinks/ (9)
11. Cravings Value — /category/value-menu/ (3)
12. Vegetarian — /category/vegetarian-cravings/ (6)
13. Groups — /category/groups/ (7)
14. Taco Tuesdays — /category/taco-tuesdays/ (1)

Total: 116 category entries; many items repeat across categories.

## Items per category (names only; no prices anywhere)

- Crispy Chicken (9): Crispy Chicken Burrito; Crispy Chicken Taco; Crispy
  Chicken Quesadilla; Crispy Chicken Strips – 2 Pc; 3 Pc; 5 Pc; Crispy
  Chicken Loaded Fries; Crispy Chicken Loaded Nachos; Crispy Chicken Loaded
  Fries Meal.
- Fries (4): Cheesy Topped Fries; Fries Bell Grande; Fries Supreme; Seasoned
  Fries.
- Fan Favourites (11): Grilled Cheese Triple Layered Crunchwrap Meal; Mountain
  Dew Baja Blast Zero Sugar; Build Your Own Deluxe Box; Crispy Chicken
  Burrito; Crunchwrap Supreme; Volcano Burrito; Grilled Cheese Triple Layer
  Crunchwrap Deluxe Box Plus; Quesadilla; X6 Chocolate Orange Churro Bites;
  Crunchy Taco Supreme; Crunchy Taco.
- Meals (21): Grilled Cheese Triple Layer Crunchwrap Deluxe Box Plus; Grilled
  Cheese Triple Layered Crunchwrap Meal; Crunchwrap Supreme Bundle for 2;
  Grilled Cheese Chicken Quesadilla Box; Grilled Cheese Volcano Burrito Box;
  Grilled Cheese Crunchwrap Supreme Box; Grilled Cheese Quesadilla Meal;
  Grilled Cheese Crunchwrap Supreme Meal; Grilled Cheese Volcano Burrito Meal;
  Build Your Own Deluxe Box; Crispy Chicken Burrito Meal; Beefy Melt Burrito
  Combo; Crunchwrap Supreme Meal; Volcano Burrito Meal; Two Taco Supreme
  Meal; Quesadilla Meal; Chalupa Supreme Meal; Burrito Meal for 2; Cheese
  Quesadilla Meal; Cheesy Gordita Crunch Meal; 7 Layer Burrito Meal.
- Tacos (5): Crunchy Taco; Soft Taco; Crunchy Taco Supreme; Soft Taco
  Supreme; Crispy Chicken Soft Taco.
- Burritos (8): Crispy Chicken Burrito; Volcano Burrito; Beefy Melt Burrito;
  7 Layer Burrito; Double Cheesy Black Bean Cravings Burrito; Beefy Nacho
  Cravings Burrito; Spicy Chicken Cravings Burrito; Cheesy Roll-Up.
- Specialities (8): Grilled Cheese Triple Layered Crunchwrap®; Loaded
  Protein Bowl; Crunchwrap Supreme®; Quesadilla; Cheese Quesadilla; Chalupa
  Supreme; Cheesy Gordita Crunch; Mini Quesadilla.
- Sides (16): 2 / 3 / 5 Crispy Chicken Tenders (with a Choice of Dip);
  Cheesy Topped Fries; Cheesy Topped Nachos; Nachos Bell Grande; Fries Bell
  Grande; Fries Supreme; Seasoned Fries; Seasoned Nachos; Black Beans;
  Seasoned Rice; Sour Cream; Nacho Cheese Sauce; Jalapeños; Guacamole.
- Desserts (8): X3 / X6 / X9 Chocolate Orange Churro Bites; Caramel Apple
  Empanada; Cinnamon Twists; Churros with Dip; Grande Cinnamon Twists;
  Churros Sharer.
- Drinks (9): Mountain Dew Baja Blast® Zero Sugar; Pepsi Max; Red Bull; Diet
  Pepsi; Tango Orange Zero'd; 7UP Free (500ml); Robinson Apple and
  Blackcurrant; Ballygowan Still Natural Mineral Water; Mountain Dew No Sugar
  Citrus.
- Cravings Value (3): Firecracker Chicken Crunchwrap™ Slider; Beefy Nacho
  Cravings Burrito; Mini Quesadilla.
- Vegetarian (6): New Veggie Deluxe Box; Cheese Quesadilla Meal; 7 Layer
  Burrito Meal; 7 Layer Burrito; Cheese Quesadilla; Double Cheesy Black Bean
  Cravings Burrito.
- Groups (7): Cravings Meal for 2; Nachos Bell Grande; Fries Bell Grande;
  Fries Supreme; Grande Cinnamon Twists; Churros Sharer; Dip Cravings.
- Taco Tuesdays (1): TACO TUESDAY – BOGOF TACO SUPREMES.

## Nutrition / allergen sources (official, no PDF)

- Nutrition: https://www.tacobell.co.uk/nutrition-information/ — embedded
  searchable/filterable Nutritionix table, headed "Last Updated 11/20/2026".
  Columns: Item, Serving Size, kJ, kcal, Fat, Saturated Fat, Carbohydrates,
  Sugars, Protein, Salt, plus Nutrition Facts / Ingredients / View Label links
  per row. Variant-level: tacos, crunchwraps, quesadillas, chalupas and meals
  have separate rows per filling (Beef / Black Beans / Grilled Chicken) and
  per size, so most items have no single kcal figure. Also lists items not on
  the menu pages (e.g. Chicken Bites, BBQ Habanero Tenders) and vice versa.
- Allergen: https://www.tacobell.co.uk/allergen-information/ — same embedded
  tool, 14 allergen checkboxes (Celery, Cereals containing Gluten,
  Crustaceans, Eggs, Fish, Lupin, Milk, Molluscs, Mustard, Peanuts, Sesame,
  Soybeans, Sulphur Dioxide/Sulphites, Tree Nuts), agreement checkbox + GO
  button; disclaimer: data is not a substitute for medical advice, check
  allergen info in-store. No PDF.

## Calorie appendix — from the official nutrition table ONLY

Figures below were seen only in the nutrition table (not on menu pages), for
menu items with an exact/unambiguous match. Do not treat these as menu-page
prices/calories. No prices were found for any item.

- Burritos: Crispy Chicken Burrito 578 kcal; Beefy Melt Burrito 587; 7 Layer
  Burrito 452; Beefy Nacho Cravings Burrito 392; Double Cheesy Black Bean
  Cravings Burrito 389; Spicy Chicken Cravings Burrito 277; Cheesy Roll-Up 191.
- Tacos (by filling Beef / Black Beans / Grilled Chicken): Crunchy Taco
  174 / 132 / 150; Crunchy Taco Supreme 193 / 151 / 168; Soft Taco
  189 / 147 / 165; Soft Taco Supreme 208 / 166 / 183; Crispy Chicken Soft
  Taco 312.
- Specialities: Crunchwrap Supreme 516 / 474 / 491; Cheesy Gordita Crunch
  527 / 485 / 502; Chalupa Supreme 371 / 329 / 346; Loaded Protein Bowl 234.
  (Quesadilla kcal NOT assigned: table rows did not give a clean single match.)
- Sides: Crispy Chicken Tenders (plain) 2 Pc 216, 3 Pc 324, 5 Pc 540 (higher
  with dips, e.g. 3 Pc with Cali Ranch 475); Seasoned Fries Regular 261 /
  Large 358 / XL 522; Seasoned Nachos 344; Fries Bell Grande 1055; Fries
  Supreme 614; Nachos Bell Grande 768; Black Beans 83; Seasoned Rice 160;
  Sour Cream 49; Nacho Cheese Sauce 84; Guacamole 34; Jalapeños 2.
- Desserts: Caramel Apple Empanada 255; Cinnamon Twists 172; Grande Cinnamon
  Twists 687; 3x Chocolate Orange Churro Bites 192, 6x 384, 9x 576; 3x Salted
  Caramel Churro Bites 150, 6x 300, 9x 450. ("Churros with Dip" / "Churros
  Sharer" match no single table row — no figure assigned.)
- Drinks (Regular / Large unless stated): Mountain Dew Baja Blast Zero Sugar
  13 / 25; Pepsi Max 11 / 21, Can 4, 500ml 2; Diet Pepsi 13 / 25, Can 7,
  500ml 4; 7UP Free 45 / 85, Can 22, 500ml 10; Red Bull 115, Sugar Free 8,
  Winter 113; Robinsons Apple and Blackcurrant 9 / 13; Bottled Water 0.
- Meal/box calories NOT assigned: they depend on filling/size choices in the
  table.

## Decision needed before building (asked 2026-11-30)

UK prices do not exist on the official site. Options:
A. Build the UK section WITHOUT prices (names, descriptions, verified kcal
   where matched; pages state plainly that Taco Bell UK publishes no prices
   and prices vary by location — check in store/app).
B. Add clearly-labelled reference prices taken from UK delivery menus
   (Deliveroo/Just Eat, as rival UK menu sites do). This changes the site's
   official-sources-only price rule and needs Muhammad's explicit approval.

## Limits of this research

- No Network-tab access in the inspection browser, so the "no JSON API"
  finding rests on the pages themselves (menu fully in initial HTML, no API
  URL linked) + the WP REST root responding; no menu-products endpoint was
  identified.
- The nutrition table has hundreds of variant rows; only the matches above
  were transcribed. Meal/box calories were not assigned.
