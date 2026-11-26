# Duplicate-slug audit — Taco Bell Menu site

Checked: 2026-11-26. Source: `lib/data/menu.ts` (`162` raw entries), grouped by `canonicalSlug()` — the slug with any `veg-` or `value-` prefix removed.

- Raw entries: 162
- Unique dishes: 150
- Duplicate groups (same dish under 2+ slugs): 9
- Extra entries caused by cross-listing: 12

> REPORT ONLY. Nothing was merged and no canonical tag was changed. Merging or setting canonicals needs the user's approval first.

## What a "duplicate group" is

One dish listed in more than one category. The site keeps a separate entry per category (so each category page can list it), with a prefix on the slug: `veg-` for the vegetarian-options listing and `value-` for the value-menu listing. The home (unprefixed) entry is the main one.


## bean-burrito — 2 entries

| slug | category | price | calories | vegetarian | on official menu |
|---|---|---|---|---|---|
| `bean-burrito` | burritos | $1.99 – $2.19 | 350–360 cal | Yes | Yes |
| `veg-bean-burrito` | vegetarian-options | $1.99 – $2.19 | 350–360 cal | Yes | Yes |

**What differs between them:**
- `description`: `bean-burrito` = "Refried beans, red sauce, diced onions and cheddar rolled in a flour tortilla. Simple, vegetarian and filling for the price."; `veg-bean-burrito` = "Refried beans, red sauce, diced onions and cheddar rolled in a flour tortilla. AVA-certified vegetarian."
- `customization`: `bean-burrito` = Add seasoned rice; Add sour cream; Fresco style; `veg-bean-burrito` = Add seasoned rice; Fresco style

## black-bean-crunchwrap-supreme — 2 entries

| slug | category | price | calories | vegetarian | on official menu |
|---|---|---|---|---|---|
| `black-bean-crunchwrap-supreme` | crunchwraps | $5.99 – $6.99 | 520 | Yes | Yes |
| `veg-black-bean-crunchwrap-supreme` | vegetarian-options | $5.99 – $6.99 | 520 | Yes | Yes |

**What differs between them:**
- `description`: `black-bean-crunchwrap-supreme` = "The same Crunchwrap build with black beans in place of the beef, keeping the tostada crunch, cheese sauce and sour cream."; `veg-black-bean-crunchwrap-supreme` = "The Crunchwrap build with black beans in place of beef, keeping the tostada crunch, cheese sauce and sour cream. AVA-certified vegetarian."

## cheesy-bean-and-rice-burrito — 3 entries

| slug | category | price | calories | vegetarian | on official menu |
|---|---|---|---|---|---|
| `cheesy-bean-and-rice-burrito` | burritos | $1.49 – $1.99 | 400 | Yes | Yes |
| `veg-cheesy-bean-and-rice-burrito` | vegetarian-options | $1.49 – $1.99 | 400 | Yes | Yes |
| `value-cheesy-bean-and-rice-burrito` | value-menu | $1.49 – $1.99 | 400 | Yes | Yes |

**What differs between them:**
- `description`: `cheesy-bean-and-rice-burrito` = "Refried beans and seasoned rice with nacho cheese sauce and Creamy Jalapeño sauce. The most filling item on the Luxe Value Menu at 400 calories."; `veg-cheesy-bean-and-rice-burrito` = "Refried beans and seasoned rice with nacho cheese sauce and Creamy Jalapeño sauce. AVA-certified vegetarian and the most filling value item at 400 calories."; `value-cheesy-bean-and-rice-burrito` = "Refried beans and seasoned rice with nacho cheese sauce and Creamy Jalapeño sauce. The most filling value item at 400 calories."
- `customization`: `cheesy-bean-and-rice-burrito` = Add sour cream; Add onions; Fresco style; `veg-cheesy-bean-and-rice-burrito` = Add sour cream; Fresco style; `value-cheesy-bean-and-rice-burrito` = Add sour cream; Fresco style

## cheesy-double-beef-burrito — 2 entries

| slug | category | price | calories | vegetarian | on official menu |
|---|---|---|---|---|---|
| `cheesy-double-beef-burrito` | burritos | $2.99 | 560 | No | No |
| `value-cheesy-double-beef-burrito` | value-menu | $2.99 | 560 | No | No |

**What differs between them:**
- `customization`: `cheesy-double-beef-burrito` = Add sour cream; Add nacho cheese sauce; `value-cheesy-double-beef-burrito` = Add sour cream

## cheesy-roll-up — 3 entries

| slug | category | price | calories | vegetarian | on official menu |
|---|---|---|---|---|---|
| `cheesy-roll-up` | specialties | $1.39 – $1.79 | 170–180 cal | Yes | Yes |
| `veg-cheesy-roll-up` | vegetarian-options | $1.39 – $1.79 | 170–180 cal | Yes | Yes |
| `value-cheesy-roll-up` | value-menu | $1.39 – $1.79 | 170–180 cal | Yes | Yes |

**What differs between them:**
- `description`: `cheesy-roll-up` = "A flour tortilla rolled around melted three-cheese blend. The simplest vegetarian item on the menu and the cheapest main, from $1.39."; `veg-cheesy-roll-up` = "A flour tortilla rolled around melted three-cheese blend. The simplest vegetarian item on the menu and the cheapest main, from $1.39."; `value-cheesy-roll-up` = "A flour tortilla rolled around melted three-cheese blend. The cheapest main on the Luxe Value Menu, from $1.39."

## chili-cheese-burrito — 2 entries

| slug | category | price | calories | vegetarian | on official menu |
|---|---|---|---|---|---|
| `chili-cheese-burrito` | burritos | $2.99 | 380 | No | Yes |
| `value-chili-cheese-burrito` | value-menu | $2.99 | 380 | No | Yes |

**What differs between them:**
- Nothing differs except the slug and the category. Same name, price, calories, description, ingredients and flags.

## spicy-potato-soft-taco — 3 entries

| slug | category | price | calories | vegetarian | on official menu |
|---|---|---|---|---|---|
| `spicy-potato-soft-taco` | tacos | $1.39 – $1.79 | 240 | Yes | Yes |
| `veg-spicy-potato-soft-taco` | vegetarian-options | $1.39 – $1.79 | 240 | Yes | Yes |
| `value-spicy-potato-soft-taco` | value-menu | $1.39 – $1.79 | 240 | Yes | Yes |

**What differs between them:**
- `description`: `spicy-potato-soft-taco` = "Crispy potato bites, lettuce, cheddar and chipotle sauce in a soft tortilla. A vegetarian staple and one of the cheapest hot items on the menu."; `veg-spicy-potato-soft-taco` = "Crispy potato bites, lettuce, cheddar and chipotle sauce in a soft tortilla. AVA-certified vegetarian and one of the cheapest hot items on the menu."; `value-spicy-potato-soft-taco` = "Crispy potato bites, lettuce, cheddar and chipotle sauce in a soft tortilla. Vegetarian and one of the cheapest hot items on the menu."
- `customization`: `spicy-potato-soft-taco` = Add black beans; Fresco style; Extra chipotle sauce; `veg-spicy-potato-soft-taco` = Add black beans; Fresco style; `value-spicy-potato-soft-taco` = Add black beans; Fresco style

## veggie-bowl — 2 entries

| slug | category | price | calories | vegetarian | on official menu |
|---|---|---|---|---|---|
| `veggie-bowl` | bowls | $7.99 | 510 | Yes | Yes |
| `veg-veggie-bowl` | vegetarian-options | $7.99 | 510 | Yes | Yes |

**What differs between them:**
- `description`: `veggie-bowl` = "Seasoned rice, black beans, lettuce, cheese and pico de gallo in a bowl, no tortilla. The highest-fibre single item in the nutrition guide at 13g."; `veg-veggie-bowl` = "Seasoned rice, black beans, lettuce, cheese and pico de gallo in a bowl, no tortilla. AVA-certified vegetarian with 13g of fibre."

## veggie-mexican-pizza — 2 entries

| slug | category | price | calories | vegetarian | on official menu |
|---|---|---|---|---|---|
| `veggie-mexican-pizza` | specialties | $5.89 – $6.29 | 460 | Yes | Yes |
| `veg-veggie-mexican-pizza` | vegetarian-options | $5.89 – $6.29 | 460 | Yes | Yes |

**What differs between them:**
- `description`: `veggie-mexican-pizza` = "The Mexican Pizza with black beans instead of beef, keeping the fried tortillas, pizza sauce, cheese and tomatoes."; `veg-veggie-mexican-pizza` = "The Mexican Pizza with black beans instead of beef, keeping the fried tortillas, pizza sauce, cheese and tomatoes. AVA-certified vegetarian."
