"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { mealBuilderCombos } from "@/lib/guides";

// Interactive meal builder: the visitor types a budget in dollars and
// sees main + side + drink combinations that fit under it. The
// combinations are computed in the browser from the site's own verified
// prices (lib/guides.ts mealBuilderCombos), so the list updates instantly
// as the amount changes. The default budget is $5, so the server-rendered
// page already shows example combinations before any typing.
export default function MealBuilder() {
  const [budgetInput, setBudgetInput] = useState("5");
  const [vegetarianOnly, setVegetarianOnly] = useState(false);

  const budget = useMemo(() => {
    const n = parseFloat(budgetInput);
    return Number.isFinite(n) ? n : NaN;
  }, [budgetInput]);

  const result = useMemo(
    () => mealBuilderCombos(budget, { vegetarianOnly }),
    [budget, vegetarianOnly],
  );

  const inputCls =
    "min-h-11 w-32 rounded-md border border-[#E7DED2] bg-white px-3 py-2 text-base font-bold text-[#1F1B24]";

  return (
    <div>
      <fieldset className="rounded-md border border-[#E7DED2] bg-white p-4">
        <legend className="px-1 text-sm font-bold text-[#1F1B24]">Your budget</legend>
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label
              htmlFor="meal-builder-budget"
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#6B6259]"
            >
              Amount in dollars
            </label>
            <div className="flex items-center gap-1">
              <span aria-hidden="true" className="text-lg font-bold text-[#1F1B24]">$</span>
              <input
                id="meal-builder-budget"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                className={inputCls}
                aria-describedby="meal-builder-help"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pb-1" role="group" aria-label="Quick budgets">
            {[3, 5, 7, 10].map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => setBudgetInput(String(amount))}
                className="min-h-11 rounded-md border border-[#E7DED2] px-3 py-2 text-sm font-semibold hover:bg-[#FDF8F0]"
                aria-pressed={budgetInput === String(amount)}
              >
                ${amount}
              </button>
            ))}
          </div>
          <label
            htmlFor="meal-builder-veg"
            className="flex cursor-pointer items-center gap-2 pb-2 text-sm font-semibold text-[#1F1B24]"
          >
            <input
              id="meal-builder-veg"
              type="checkbox"
              checked={vegetarianOnly}
              onChange={(e) => setVegetarianOnly(e.target.checked)}
              className="h-4 w-4 accent-[#5E2B97]"
            />
            Vegetarian only
          </label>
        </div>
        <p id="meal-builder-help" className="mt-3 text-xs text-[#6B6259]">
          Each meal is one main + one side + one drink, built only from dishes with a verified
          price. Totals use the middle of each dish&apos;s reference price range, and tax is not
          included. Prices are reference ranges and vary by location.
        </p>
      </fieldset>

      <div aria-live="polite">
        {!Number.isFinite(budget) || budget <= 0 ? (
          <p className="mt-6 rounded-md border border-[#E7DED2] bg-white p-6 text-center text-[#6B6259]">
            Type an amount above $0 to see meals that fit your budget — for example, $5.
          </p>
        ) : result.totalCount === 0 ? (
          <p className="mt-6 rounded-md border border-[#E7DED2] bg-white p-6 text-center text-[#6B6259]">
            No full meal (one main + one side + one drink) fits under ${budget.toFixed(2)}
            {vegetarianOnly ? " with vegetarian dishes only" : ""}. The cheapest possible full
            meal costs{" "}
            {result.cheapestTotal != null ? `$${result.cheapestTotal.toFixed(2)}` : "more than that"}{" "}
            in midpoint reference prices — try a higher amount
            {vegetarianOnly ? ", or switch off “Vegetarian only”" : ""}. Single dishes under your
            budget are listed on the{" "}
            <Link href="/us/under-5-dollars" className="font-semibold text-[#5E2B97] hover:underline">
              under $5 page
            </Link>
            .
          </p>
        ) : (
          <>
            <p className="mt-6 text-sm text-[#6B6259]" role="status">
              {result.totalCount} meal{result.totalCount === 1 ? "" : "s"} fit{result.totalCount === 1 ? "s" : ""} under $
              {budget.toFixed(2)}
              {vegetarianOnly ? " (vegetarian only)" : ""} — showing the {result.combos.length} most
              filling first.
            </p>
            <div className="mt-4 space-y-4">
              {result.combos.map((meal) => (
                <div
                  key={`${meal.main.slug}-${meal.side.slug}-${meal.drink.slug}`}
                  className="rounded-md border border-[#E7DED2] bg-white p-5"
                >
                  <ul className="space-y-1 text-sm">
                    <li>
                      <Link href={`/us/item/${meal.main.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                        {meal.main.name}
                      </Link>{" "}
                      — ${meal.main.price.toFixed(2)},{" "}
                      {meal.main.calories != null ? `${meal.main.calories} cal` : "calories Not verified"}
                    </li>
                    <li>
                      <Link href={`/us/item/${meal.side.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                        {meal.side.name}
                      </Link>{" "}
                      — ${meal.side.price.toFixed(2)},{" "}
                      {meal.side.calories != null ? `${meal.side.calories} cal` : "calories Not verified"}
                    </li>
                    <li>
                      <Link href={`/us/item/${meal.drink.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                        {meal.drink.name}
                      </Link>{" "}
                      — ${meal.drink.price.toFixed(2)},{" "}
                      {meal.drink.calories != null ? `${meal.drink.calories} cal` : "calories Not verified"}
                    </li>
                  </ul>
                  <p className="mt-3 text-sm font-bold">
                    Total: ${meal.main.price.toFixed(2)} + ${meal.side.price.toFixed(2)} + $
                    {meal.drink.price.toFixed(2)} = ${meal.total.toFixed(2)} ·{" "}
                    {meal.calories != null ? `${meal.calories} cal` : "calories Not verified"}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
