// Taco Bell US sauces, dips and sauce packets — verified add-on data.
//
// Why this file exists: sauces are add-ons, not dishes, so they were
// deliberately excluded from lib/data/menu.ts (see DATA_NOTES.md,
// "17 official listings excluded as extras, not dishes"). The /us/sauces
// guide needs them, so they live here instead of being mixed into the
// dish catalogue — dish counts elsewhere on the site do not change.
//
// Sources (checked 20 Nov 2026 and again 26 Nov 2026, identical both
// times): the official Taco Bell menu listings on tacobell.com, as
// recorded in OFFICIAL_MENU_EXTRACTION_2026-11-20.json and
// OFFICIAL_MENU_EXTRACTION_2026-11-26.json in the project root. Prices
// are the single reference price shown in those listings; Taco Bell
// restaurants are franchised and set their own prices, so every price
// here is labelled a reference price that varies by location. Sodium
// for the free packets is from Taco Bell's Nutritionix table
// (NUTRITIONIX_EXTRACTION_2026-11-26.json); sodium for the paid add-ons
// was not in that table, so it is null and pages render "Not verified".
//
// Honesty notes:
// - Creamy Sriracha Sauce showed 0 calories in the official listing.
//   A creamy sauce at 0 calories is not plausible (the same extraction
//   used 0 as a placeholder for two burritos in November), and no
//   Nutritionix row corroborates it, so its calories are null here and
//   the page renders "Not verified" rather than repeating a likely
//   placeholder as fact.
// - Jalapeño Peppers also listed 0 calories; a small portion of pickled
//   peppers at 0 calories is plausible, so the listed figure is kept
//   and labelled "as listed".
// - `vegetarian` is the official listing's AVA (American Vegetarian
//   Association) flag. It is NOT a vegan claim: creamy sauces, ranch
//   and cheese sauces contain dairy, and Taco Bell certifies no sauce
//   as vegan on the data this site holds.
// - Heat: no Scoville or official heat rating is in the data. The free
//   packets are presented in the order Taco Bell lists them — Mild,
//   Hot, Fire, Diablo — and the page says the order comes from the
//   packet names, not from a measured heat scale.

export type SauceKind = "free-packet" | "paid-add-on" | "side-cup";

export interface Sauce {
  name: string;
  kind: SauceKind;
  /** Single reference price as listed on tacobell.com; 0 = listed free. */
  price: number;
  /** Verified calories per packet / add-on portion, or null. */
  calories: number | null;
  /** Verified sodium in mg (free packets only), or null. */
  sodiumMg: number | null;
  /** Official listing's AVA vegetarian flag. Never a vegan claim. */
  vegetarian: boolean;
  /** Original one-line note: what it is, from the name and listing type. */
  note: string;
  /**
   * Lowercase terms matched against dish ingredients/descriptions in
   * lib/data/menu.ts to compute "dishes that already come with it".
   * Empty when no dish lists the sauce by that name.
   */
  matchTerms: string[];
  /** Official listing path on tacobell.com. */
  sourcePath: string;
}

export const SAUCES_VERIFIED_DATE = "2026-11-26";

export const SAUCES: Sauce[] = [
  // ---- Free sauce packets (listed at $0.00) ----
  {
    name: "Mild Sauce Packet",
    kind: "free-packet",
    price: 0,
    calories: 0,
    sodiumMg: 30,
    vegetarian: true,
    note: "The gentlest of the four free packets by name — tomato-based table sauce for adding flavour without much heat.",
    matchTerms: [],
    sourcePath: "/food/sides/mild-sauce-packet",
  },
  {
    name: "Hot Sauce Packet",
    kind: "free-packet",
    price: 0,
    calories: 0,
    sodiumMg: 45,
    vegetarian: true,
    note: "The classic step up from Mild. If you only grab one packet, this is the middle of the ladder.",
    matchTerms: [],
    sourcePath: "/food/sides/hot-sauce-packet",
  },
  {
    name: "Fire Sauce Packet",
    kind: "free-packet",
    price: 0,
    calories: 0,
    sodiumMg: 55,
    vegetarian: true,
    note: "Second-hottest packet by name, and the saltiest of the free packets at 55 mg of sodium.",
    matchTerms: [],
    sourcePath: "/food/sides/fire-sauce-packet",
  },
  {
    name: "Diablo Sauce Packet",
    kind: "free-packet",
    price: 0,
    calories: 0,
    sodiumMg: 35,
    vegetarian: true,
    note: "The hottest packet by name. Still 0 calories, and less sodium than Fire.",
    matchTerms: [],
    sourcePath: "/food/sides/diablo-sauce-packet",
  },
  {
    name: "Breakfast Salsa",
    kind: "free-packet",
    price: 0,
    calories: 0,
    sodiumMg: 50,
    vegetarian: true,
    note: "The breakfast packet, listed with the breakfast menu rather than the other sauce packets.",
    matchTerms: [],
    sourcePath: "/food/sides/breakfast-salsa",
  },
  // ---- Paid add-on sauces and dips ----
  {
    name: "Avocado Verde Salsa Sauce Packet",
    kind: "paid-add-on",
    price: 0.29,
    calories: 50,
    sodiumMg: null,
    vegetarian: true,
    note: "The Cantina-menu salsa packet. The cheapest paid sauce on the list, and the sauce family behind the Cantina Chicken dishes.",
    matchTerms: ["avocado verde"],
    sourcePath: "/food/sides-sweets/cantina-sauce",
  },
  {
    name: "Mexican Pizza Sauce",
    kind: "paid-add-on",
    price: 0.3,
    calories: 15,
    sodiumMg: null,
    vegetarian: true,
    note: "The pizza sauce from the Mexican Pizza, sold as an add-on. One of the two lightest paid sauces at 15 calories.",
    matchTerms: ["pizza sauce"],
    sourcePath: "/food/sauces/mexican-pizza-sauce",
  },
  {
    name: "Red Sauce",
    kind: "paid-add-on",
    price: 0.45,
    calories: 15,
    sodiumMg: null,
    vegetarian: true,
    note: "The mild red sauce inside the Bean Burrito and Pintos N Cheese. 15 calories, tied lightest of the paid sauces.",
    matchTerms: ["red sauce"],
    sourcePath: "/food/sauces/red-sauce",
  },
  {
    name: "Onion and Cilantro Blend",
    kind: "paid-add-on",
    price: 0.5,
    calories: 5,
    sodiumMg: null,
    vegetarian: true,
    note: "Not a sauce but a fresh topping blend, listed with the sauces. The lightest paid add-on at 5 calories.",
    matchTerms: [],
    sourcePath: "/food/sauces/onion-and-cilantro-blend",
  },
  {
    name: "Creamy Sriracha Sauce",
    kind: "paid-add-on",
    price: 0.6,
    calories: null,
    sodiumMg: null,
    vegetarian: false,
    note: "A creamy sriracha add-on. The official listing showed 0 calories, which is not plausible for a creamy sauce and is not corroborated, so calories are shown as not verified.",
    matchTerms: ["sriracha"],
    sourcePath: "/food/sides/creamy-sriracha-sauce",
  },
  {
    name: "Jalapeño Peppers",
    kind: "paid-add-on",
    price: 0.65,
    calories: 0,
    sodiumMg: null,
    vegetarian: false,
    note: "Pickled jalapeño slices as an add-on, listed at 0 calories. Several dishes list 'Add jalapeños' as a customization.",
    matchTerms: [],
    sourcePath: "/food/sides/jalapeo-peppers",
  },
  {
    name: "Creamy Jalapeño Sauce",
    kind: "paid-add-on",
    price: 0.79,
    calories: 180,
    sodiumMg: null,
    vegetarian: true,
    note: "The quesadilla sauce: it is already inside the Cheese, Chicken, Steak and Cantina Chicken Quesadillas in the site's data, and inside the Cheesy Bean and Rice Burrito.",
    matchTerms: ["creamy jalapeño"],
    sourcePath: "/food/sauces/creamy-jalapeno-sauce",
  },
  {
    name: "Chipotle Sauce",
    kind: "paid-add-on",
    price: 0.79,
    calories: 200,
    sodiumMg: null,
    vegetarian: true,
    note: "Smoky chipotle sauce. Dishes list it as chipotle sauce or creamy chipotle sauce — Cantina Chicken items and the Spicy Potato Soft Taco among them.",
    matchTerms: ["chipotle sauce"],
    sourcePath: "/food/sauces/chipotle-sauce",
  },
  {
    name: "Spicy Ranch",
    kind: "paid-add-on",
    price: 0.79,
    calories: 200,
    sodiumMg: null,
    vegetarian: true,
    note: "The spicy ranch inside the Cheesy Gordita Crunch, sold as an add-on for everything else.",
    matchTerms: ["spicy ranch"],
    sourcePath: "/food/sauces/spicy-ranch",
  },
  {
    name: "Avocado Ranch Sauce",
    kind: "paid-add-on",
    price: 0.79,
    calories: 220,
    sodiumMg: null,
    vegetarian: true,
    note: "The heaviest sauce on the list at 220 calories — more than a Crunchy Taco. It comes standard on Cantina Chicken soft tacos and the Naked Chicken Chalupa.",
    matchTerms: ["avocado ranch"],
    sourcePath: "/food/sauces/avocado-ranch-sauce",
  },
  {
    name: "Reduced-Fat Sour Cream",
    kind: "paid-add-on",
    price: 0.99,
    calories: 35,
    sodiumMg: null,
    vegetarian: true,
    note: "The sour cream from every Supreme taco, as a paid add-on. Light at 35 calories next to the creamy sauces.",
    matchTerms: ["sour cream"],
    sourcePath: "/food/sauces/reduced-fat-sour-cream",
  },
  {
    name: "Guacamole",
    kind: "paid-add-on",
    price: 1.39,
    calories: 70,
    sodiumMg: null,
    vegetarian: true,
    note: "The most expensive dip add-on, and the swap the menu itself offers for nacho cheese sauce on Nacho Fries.",
    matchTerms: ["guacamole"],
    sourcePath: "/food/sauces/guacamole",
  },
  // ---- Side cup (also a menu item with its own page) ----
  {
    name: "Nacho Cheese Sauce",
    kind: "side-cup",
    price: 1.29,
    calories: 60,
    sodiumMg: null,
    vegetarian: true,
    note: "A side cup of warm nacho cheese sauce for dipping. It is also already inside 20-plus dishes, from Nacho Fries to the Beefy 5-Layer Burrito.",
    matchTerms: ["nacho cheese sauce"],
    sourcePath: "/food/sauces/nacho-cheese-sauce",
  },
];
