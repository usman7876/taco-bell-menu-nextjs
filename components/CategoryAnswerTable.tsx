"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { MenuItem } from "@/lib/data/menu";
import { dedupeItems, itemPageSlug } from "@/lib/data/menu";
import { caloriesLabel, formatDate, priceRangeLabel } from "@/lib/format";

/**
 * Answer-first table for a category page: one row per dish with its
 * reference price, calories, vegetarian status and allergens, so the
 * answer is visible without opening every item card. Sorting is done in
 * the browser (client-side) on the same data the cards use; the table is
 * server-rendered first, so the rows are in the page HTML.
 *
 * Styling follows components/GuideTable.tsx: horizontal scrolling on
 * narrow screens (instead of pushing the page wider) and a keyboard-
 * focusable scroll region.
 */

type SortKey = "relevance" | "price-asc" | "price-desc" | "calories-asc" | "calories-desc";

function priceSortValue(item: MenuItem): number {
  return item.priceMin ?? Infinity;
}

/**
 * Sort key for calories: the single figure when there is one, otherwise
 * the low end of a published range ("190–200 cal" sorts as 190). Items
 * with no verified figure sort last.
 */
function calorieSortValue(item: MenuItem): number {
  if (item.calories != null) return item.calories;
  const match = item.calorieRange?.match(/^([\d,]+)/);
  if (match) return parseInt(match[1].replace(/,/g, ""), 10);
  return Infinity;
}

/**
 * Allergen cell, using the same rule as the item page: a list when
 * allergens are recorded; "None" when Taco Bell's nutrition table
 * (Nutritionix) was checked and covers none of the 11 allergens it
 * tracks for this item; "Not verified" when allergens were never
 * confirmed for the item.
 */
function allergenLabel(item: MenuItem): string {
  if (item.allergens.length > 0) return item.allergens.join(", ");
  if (item.nutritionSourceUrl) return "None";
  return "Not verified";
}

export default function CategoryAnswerTable({
  items,
  categoryName,
  lastVerified,
}: {
  /** The category's entries from getItemsByCategory (including cross-listed entries). */
  items: MenuItem[];
  categoryName: string;
  /** Most recent verification date across the category's items (ISO), or null. */
  lastVerified: string | null;
}) {
  const [sort, setSort] = useState<SortKey>("relevance");

  // Same set of dishes as the cards below: de-duplicated so a dish
  // cross-listed in a second category appears once.
  const rows = useMemo(() => {
    const list = dedupeItems(items);
    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => priceSortValue(a) - priceSortValue(b));
        break;
      case "price-desc":
        sorted.sort((a, b) => priceSortValue(b) - priceSortValue(a));
        break;
      case "calories-asc":
        sorted.sort((a, b) => calorieSortValue(a) - calorieSortValue(b));
        break;
      case "calories-desc":
        sorted.sort((a, b) => calorieSortValue(b) - calorieSortValue(a));
        break;
    }
    return sorted;
  }, [items, sort]);

  // "Last verified" + source, from the data: the category's items'
  // verification dates (passed in) and their source URLs. When every item
  // shares one source it is linked directly; otherwise the official menu
  // index is linked and each row's item page links its own source.
  const sources = [...new Set(rows.map((i) => i.sourceUrl))];
  const sourceHref =
    sources.length === 1 ? sources[0] : "https://www.tacobell.com/food";

  /** Clicking a column heading sorts by it; clicking again reverses it. */
  function toggleSort(column: "price" | "calories") {
    if (column === "price") {
      setSort((s) => (s === "price-asc" ? "price-desc" : "price-asc"));
    } else {
      setSort((s) => (s === "calories-asc" ? "calories-desc" : "calories-asc"));
    }
  }

  function sortIndicator(column: "price" | "calories"): string {
    if (column === "price") {
      if (sort === "price-asc") return "↑";
      if (sort === "price-desc") return "↓";
      return "↕";
    }
    if (sort === "calories-asc") return "↑";
    if (sort === "calories-desc") return "↓";
    return "↕";
  }

  function ariaSort(column: "price" | "calories"): "ascending" | "descending" | "none" {
    if (column === "price") {
      if (sort === "price-asc") return "ascending";
      if (sort === "price-desc") return "descending";
      return "none";
    }
    if (sort === "calories-asc") return "ascending";
    if (sort === "calories-desc") return "descending";
    return "none";
  }

  return (
    <div>
      <div
        className="overflow-x-auto"
        tabIndex={0}
        role="region"
        aria-label={`${categoryName} at a glance — scroll sideways to see all columns`}
      >
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <caption className="sr-only">Category menu table with reference prices and calories</caption>
          <thead>
            <tr className="border-b border-[#E7DED2] text-left text-[#6B6259]">
              <th scope="col" className="py-2.5 pr-3 font-semibold">
                Item
              </th>
              <th scope="col" aria-sort={ariaSort("price")} className="py-2.5 pr-3 text-right font-semibold">
                <button
                  type="button"
                  onClick={() => toggleSort("price")}
                  aria-label={
                    sort === "price-asc"
                      ? "Sort by price, high to low"
                      : "Sort by price, low to high"
                  }
                  className="inline-flex min-h-11 items-center gap-1 font-semibold hover:text-[#1F1B24] hover:underline"
                >
                  Reference price {sortIndicator("price")}
                </button>
              </th>
              <th scope="col" aria-sort={ariaSort("calories")} className="py-2.5 pr-3 text-right font-semibold">
                <button
                  type="button"
                  onClick={() => toggleSort("calories")}
                  aria-label={
                    sort === "calories-asc"
                      ? "Sort by calories, high to low"
                      : "Sort by calories, low to high"
                  }
                  className="inline-flex min-h-11 items-center gap-1 font-semibold hover:text-[#1F1B24] hover:underline"
                >
                  Calories {sortIndicator("calories")}
                </button>
              </th>
              <th scope="col" className="py-2.5 pr-3 text-center font-semibold">
                Vegetarian
              </th>
              <th scope="col" className="py-2.5 pr-3 font-semibold">
                Allergens
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item.slug} className="border-b border-[#E7DED2] last:border-0">
                <td className="py-2.5 pr-3">
                  <Link href={`/us/item/${itemPageSlug(item)}`} className="font-semibold text-[#5E2B97] hover:underline">
                    {item.name}
                  </Link>
                </td>
                <td className="py-2.5 pr-3 text-right font-semibold">{priceRangeLabel(item)}</td>
                <td className="py-2.5 pr-3 text-right font-semibold">{caloriesLabel(item)}</td>
                <td className="py-2.5 pr-3 text-center font-semibold">{item.vegetarian ? "Yes" : "No"}</td>
                <td className="py-2.5 pr-3 text-[#6B6259]">{allergenLabel(item)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[#6B6259]">
        Last verified {lastVerified ? formatDate(lastVerified) : "Not verified"}. Source:{" "}
        <a
          href={sourceHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#5E2B97] hover:underline"
        >
          Taco Bell official menu
        </a>
        {sources.length === 1
          ? null
          : " — each item page links its own source page"}
        . Nutrition and allergens: Taco Bell&apos;s nutrition table (Nutritionix), see the item
        pages. &ldquo;None&rdquo; under Allergens means none of the 11 allergens Taco Bell&apos;s tool
        covers are in that item; &ldquo;Not verified&rdquo; means its allergens have not been
        confirmed yet. Prices are reference ranges and vary by location.
      </p>
    </div>
  );
}
