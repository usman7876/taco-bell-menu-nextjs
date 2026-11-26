#!/usr/bin/env node
/**
 * Meal-builder regression check for the Taco Bell meal builder.
 *
 * Guards against the bug reported by a live browser check on 26 Nov 2026
 * (a meal totalling over the budget appearing in the list): for each
 * budget it re-counts every fitting main + side + drink combination
 * independently of mealBuilderCombos and checks that
 *   - every shown combination totals at or under the budget,
 *   - totalCount equals the independent count,
 *   - the shown combinations are the most filling of those that fit
 *     (highest calories first, cheapest first on a tie),
 *   - cheapestTotal equals the cheapest possible full meal.
 * It also checks the vegetarian-only filter at $5.
 *
 * Run with:  npm run meal-check
 * The script reads the real data and the real builder code, so its output
 * always matches the live site. It invents nothing and changes nothing.
 */
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadTs(relPath, fakeRequire) {
  const source = fs.readFileSync(path.join(projectRoot, relPath), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const mod = { exports: {} };
  new Function("module", "exports", "require", outputText)(mod, mod.exports, fakeRequire);
  return mod.exports;
}

const menuMod = loadTs(path.join("lib", "data", "menu.ts"), require);
const guides = loadTs(path.join("lib", "guides.ts"), (id) =>
  id === "@/lib/data/menu" ? menuMod : require(id),
);

const errors = [];

function check(budget, options, label) {
  const result = guides.mealBuilderCombos(budget, options);
  const { mains, sides, drinks } = guides.mealBuilderDishes();
  const veg = options?.vegetarianOnly === true;
  const useMains = veg ? mains.filter((d) => d.vegetarian) : mains;
  const useSides = veg ? sides.filter((d) => d.vegetarian) : sides;
  const useDrinks = veg ? drinks.filter((d) => d.vegetarian) : drinks;

  // Independent brute-force recount of every fitting combination.
  const fitting = [];
  for (const main of useMains) {
    for (const side of useSides) {
      for (const drink of useDrinks) {
        const total = main.price + side.price + drink.price;
        if (total > budget) continue;
        const calories =
          main.calories != null && side.calories != null && drink.calories != null
            ? main.calories + side.calories + drink.calories
            : null;
        fitting.push({ main, side, drink, total, calories });
      }
    }
  }
  fitting.sort(
    (a, b) =>
      (b.calories ?? -1) - (a.calories ?? -1) ||
      a.total - b.total ||
      a.main.name.localeCompare(b.main.name),
  );

  if (result.totalCount !== fitting.length) {
    errors.push(
      `${label}: totalCount is ${result.totalCount} but ${fitting.length} combinations actually fit`,
    );
  }
  for (const combo of result.combos) {
    if (combo.total > budget) {
      errors.push(
        `${label}: shown meal ${combo.main.name} + ${combo.side.name} + ${combo.drink.name} totals $${combo.total.toFixed(2)}, over the $${budget.toFixed(2)} budget`,
      );
    }
  }
  const expectedShown = fitting.slice(0, 12);
  const shownKeys = result.combos.map((c) => `${c.main.slug}|${c.side.slug}|${c.drink.slug}`);
  const expectedKeys = expectedShown.map((c) => `${c.main.slug}|${c.side.slug}|${c.drink.slug}`);
  if (shownKeys.join(",") !== expectedKeys.join(",")) {
    errors.push(`${label}: shown meals are not the 12 most filling fitting meals`);
  }
  const cheapest =
    useMains.length > 0 && useSides.length > 0 && useDrinks.length > 0
      ? useMains[0].price + useSides[0].price + useDrinks[0].price
      : null;
  if (result.cheapestTotal !== cheapest) {
    errors.push(`${label}: cheapestTotal is ${result.cheapestTotal} but cheapest meal is ${cheapest}`);
  }
  console.log(
    `${label}: ${result.totalCount} fit, ${result.combos.length} shown, cheapest $${result.cheapestTotal != null ? result.cheapestTotal.toFixed(2) : "n/a"}`,
  );
}

console.log("Meal-builder check — lib/guides.ts mealBuilderCombos");
check(3, undefined, "$3");
check(5, undefined, "$5");
check(5, { vegetarianOnly: true }, "$5 vegetarian only");
check(7, undefined, "$7");
check(10, undefined, "$10");

if (errors.length > 0) {
  console.log("\nERRORS:");
  for (const e of errors) console.log(`  - ${e}`);
  process.exit(1);
}
console.log("\nOK: every shown meal fits its budget and every count matches.");
