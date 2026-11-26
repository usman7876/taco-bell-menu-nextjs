"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { MenuItem } from "@/lib/data/menu";
import { CATEGORIES, dedupeItems } from "@/lib/data/menu";
import { priceRangeLabel } from "@/lib/format";

type SortKey = "name" | "calories" | "protein" | "sodium" | "price";
type Direction = "asc" | "desc";

function num(item: MenuItem, key: SortKey): number | null {
  switch (key) {
    case "calories":
      return item.calories ?? null;
    case "protein":
      return item.nutrition?.protein ?? null;
    case "sodium":
      return item.nutrition?.sodium ?? null;
    case "price":
      return item.priceMin ?? item.priceMax ?? null;
    default:
      return null;
  }
}

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "name", label: "Item" },
  { key: "calories", label: "Calories" },
  { key: "protein", label: "Protein (g)" },
  { key: "sodium", label: "Sodium (mg)" },
  { key: "price", label: "Reference price" },
];

export default function NutritionExplorer({ items }: { items: MenuItem[] }) {
  const [sortKey, setSortKey] = useState<SortKey>("calories");
  const [direction, setDirection] = useState<Direction>("asc");
  const [vegOnly, setVegOnly] = useState(false);

  const sorted = useMemo(() => {
    // De-duplicate first: the same dish cross-listed in vegetarian-options /
    // value-menu must appear once in the table.
    const unique = dedupeItems(items);
    const list = vegOnly ? unique.filter((i) => i.vegetarian === true) : [...unique];
    list.sort((a, b) => {
      if (sortKey === "name") {
        return direction === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      }
      const av = num(a, sortKey);
      const bv = num(b, sortKey);
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      return direction === "asc" ? av - bv : bv - av;
    });
    return list;
  }, [items, sortKey, direction, vegOnly]);

  function onSort(key: SortKey) {
    if (key === sortKey) {
      setDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setDirection(key === "name" ? "asc" : "asc");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <p className="text-sm text-[#6B6259]">
          Click a column heading to sort. Values marked “Not verified” were not confirmed in our sources.
        </p>
        <label htmlFor="nutrition-veg" className="ml-auto flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#1F1B24]">
          <input
            id="nutrition-veg"
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => setVegOnly(e.target.checked)}
            className="h-4 w-4 accent-[#5E2B97]"
          />
          Vegetarian only
        </label>
      </div>

      <div className="mt-4 overflow-x-auto rounded-md border border-[#E7DED2] bg-white" tabIndex={0} role="region" aria-label="Nutrition comparison table — scroll sideways to see all columns">
        <table className="w-full min-w-[640px] text-sm">
          <caption className="sr-only">Nutrition comparison table, sortable by calories, protein and sodium</caption>
          <thead>
            <tr className="border-b border-[#E7DED2] bg-[#FDF8F0] text-left">
              {COLUMNS.map((col) => (
                <th key={col.key} scope="col" className="px-4 py-3 font-bold text-[#1F1B24]">
                  <button
                    type="button"
                    onClick={() => onSort(col.key)}
                    aria-sort={sortKey === col.key ? (direction === "asc" ? "ascending" : "descending") : undefined}
                    className="hover:text-[#5E2B97] hover:underline"
                  >
                    {col.label}
                    {sortKey === col.key ? (direction === "asc" ? " ↑" : " ↓") : ""}
                  </button>
                </th>
              ))}
              <th scope="col" className="px-4 py-3 font-bold text-[#1F1B24]">Category</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((item) => (
              <tr key={item.slug} className="border-b border-[#E7DED2] last:border-0 hover:bg-[#FDF8F0]">
                <th scope="row" className="px-4 py-3 text-left font-semibold">
                  <Link href={`/us/item/${item.slug}`} className="text-[#5E2B97] hover:underline">
                    {item.name}
                  </Link>
                </th>
                <td className="px-4 py-3">{item.calories ?? "Not verified"}</td>
                <td className="px-4 py-3">{item.nutrition?.protein ?? "Not verified"}</td>
                <td className="px-4 py-3">{item.nutrition?.sodium ?? "Not verified"}</td>
                <td className="px-4 py-3">{priceRangeLabel(item)}</td>
                <td className="px-4 py-3 text-[#6B6259]">
                  {CATEGORIES.find((c) => c.slug === item.category)?.name ?? item.category}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sorted.length === 0 ? (
        <p className="mt-4 rounded-md border border-[#E7DED2] bg-white p-6 text-center text-[#6B6259]">
          No vegetarian items with nutrition data yet.
        </p>
      ) : null}
    </div>
  );
}
