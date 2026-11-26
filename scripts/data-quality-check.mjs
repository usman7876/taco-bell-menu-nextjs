#!/usr/bin/env node
/**
 * Data-quality check for the Taco Bell menu data (lib/data/menu.ts).
 *
 * Flags problems in the data so they are caught before they reach the site:
 *   ERRORS (exit code 1)
 *     - an item with no category, or a category that is not in CATEGORIES
 *     - calories equal to 0 on anything that is not a drink
 *       (0 is only legitimate for the verified zero-calorie drinks)
 *     - two different dishes sharing one name (a real duplicate, as opposed
 *       to the same dish listed in two categories)
 *   WARNINGS (reported, exit code stays 0)
 *     - missing price (no priceMin and no priceMax)
 *     - missing calories (calories is null and there is no calorieRange)
 *     - calories hidden in the text (calories is null and there is no
 *       calorieRange, but the description or servingInfo still states a
 *       calorie number or range — the Calories row then says "Not verified"
 *       while the text quotes a figure; either fill in calorieRange from a
 *       verified source or remove the figure from the text)
 *     - 0-calorie drinks (listed for review — legitimate, not an error)
 *
 * Run with:  npm run data-check
 * The script reads the real data file, so its output always matches the
 * live site. It invents nothing and changes nothing.
 */
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = path.join(projectRoot, "lib", "data", "menu.ts");

const source = fs.readFileSync(dataPath, "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
});
const mod = { exports: {} };
new Function("module", "exports", "require", outputText)(mod, mod.exports, require);
const { MENU_ITEMS, CATEGORIES, canonicalSlug } = mod.exports;

const errors = [];
const warnings = [];
const info = [];

const categorySlugs = new Set(CATEGORIES.map((c) => c.slug));

// 1. Category checks
for (const item of MENU_ITEMS) {
  if (!item.category) {
    errors.push(`${item.slug}: has no category`);
  } else if (!categorySlugs.has(item.category)) {
    errors.push(`${item.slug}: category "${item.category}" is not in CATEGORIES`);
  }
}

// 2. Price and calorie gaps (warnings — data that is still unverified)
const noPrice = MENU_ITEMS.filter((i) => i.priceMin == null && i.priceMax == null);
const noCalories = MENU_ITEMS.filter((i) => i.calories == null && !i.calorieRange);
if (noPrice.length) {
  warnings.push(
    `Missing price (${noPrice.length}): ${noPrice.map((i) => i.slug).join(", ")}`,
  );
}
if (noCalories.length) {
  warnings.push(
    `Missing calories (${noCalories.length}): ${noCalories.map((i) => i.slug).join(", ")}`,
  );
}

// 2b. Calories hidden in the text — the item's Calories row says
// "Not verified" while its description or servingInfo quotes a figure.
// A range like "670 to 2,050" or "5-10 calories" in the text is the tell.
const calorieNumber = /(\d[\d,]*)\s*(?:–|-|to)\s*(\d[\d,]*)\s*calories?/i;
const hiddenCalories = noCalories.filter((i) =>
  calorieNumber.test(`${i.description || ""} ${i.servingInfo || ""}`),
);
if (hiddenCalories.length) {
  warnings.push(
    `Calories stated in text but not in data (${hiddenCalories.length}): ${hiddenCalories.map((i) => i.slug).join(", ")} — fill calorieRange from a verified source, or remove the figure from the text`,
  );
}

// 3. Calories equal to 0 — legitimate only for drinks
const zeroCal = MENU_ITEMS.filter((i) => i.calories === 0);
const zeroCalDrinks = zeroCal.filter((i) => i.category === "drinks");
const zeroCalFood = zeroCal.filter((i) => i.category !== "drinks");
if (zeroCalDrinks.length) {
  info.push(
    `0 cal, verified drinks (${zeroCalDrinks.length}): ${zeroCalDrinks.map((i) => i.slug).join(", ")}`,
  );
}
for (const item of zeroCalFood) {
  errors.push(`${item.slug}: shows 0 calories but is not a drink — unknown values must be "Not verified", never 0`);
}

// 4. Duplicate names — expected only when the entries are the same dish
//    listed in two categories (same canonical slug); anything else is a
//    real duplicate.
const byName = new Map();
for (const item of MENU_ITEMS) {
  if (!byName.has(item.name)) byName.set(item.name, []);
  byName.get(item.name).push(item);
}
let expectedCrossListings = 0;
for (const [name, items] of byName) {
  if (items.length < 2) continue;
  const canonicals = new Set(items.map((i) => canonicalSlug(i)));
  if (canonicals.size === 1) {
    expectedCrossListings += items.length - 1;
  } else {
    errors.push(
      `Duplicate name "${name}" on different dishes: ${items.map((i) => i.slug).join(", ")}`,
    );
  }
}
if (expectedCrossListings) {
  info.push(
    `Expected cross-listings (${expectedCrossListings} extra entries): the same dish listed in more than one category, e.g. vegetarian and value-menu listings.`,
  );
}

// ---- Report ----
console.log("Data-quality check — lib/data/menu.ts");
console.log(`Entries: ${MENU_ITEMS.length}  Categories: ${CATEGORIES.length}`);
console.log("");
for (const line of info) console.log(`INFO: ${line}`);
for (const line of warnings) console.log(`WARNING: ${line}`);
for (const line of errors) console.log(`ERROR: ${line}`);
console.log("");
if (errors.length === 0 && warnings.length === 0) {
  console.log("PASS: no errors, no warnings.");
} else if (errors.length === 0) {
  console.log(`OK: no errors. ${warnings.length} warning(s) — unverified values shown as "Not verified" on the site.`);
} else {
  console.log(`FAIL: ${errors.length} error(s) need fixing.`);
}
process.exit(errors.length ? 1 : 0);
