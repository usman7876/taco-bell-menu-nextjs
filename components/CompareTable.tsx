"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { getItemBySlug } from "@/lib/data/menu";
import { COMPARE_EVENT, readCompare } from "@/lib/compare";
import { caloriesLabel, priceRangeLabel } from "@/lib/format";

function subscribeCompare(onChange: () => void) {
  window.addEventListener(COMPARE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(COMPARE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// Snapshot as a JSON string: identical content compares equal, so React
// only re-renders when the tray selection actually changes.
function getCompareSnapshot(): string {
  return JSON.stringify(readCompare());
}

const ROWS = [
  { label: "Reference price range", get: (slug: string) => {
    const item = getItemBySlug(slug);
    return item ? priceRangeLabel(item) : "Not verified";
  }},
  { label: "Calories", get: (slug: string) => {
    const item = getItemBySlug(slug);
    return item ? caloriesLabel(item) : "Not verified";
  }},
  { label: "Protein", get: (slug: string) => {
    const item = getItemBySlug(slug);
    const v = item?.nutrition?.protein;
    return v != null ? `${v} g` : "Not verified";
  }},
  { label: "Sodium", get: (slug: string) => {
    const item = getItemBySlug(slug);
    const v = item?.nutrition?.sodium;
    return v != null ? `${v} mg` : "Not verified";
  }},
  { label: "Total fat", get: (slug: string) => {
    const item = getItemBySlug(slug);
    const v = item?.nutrition?.totalFat;
    return v != null ? `${v} g` : "Not verified";
  }},
  { label: "Vegetarian", get: (slug: string) => {
    const item = getItemBySlug(slug);
    if (!item) return "Not verified";
    return item.vegetarian ? "Yes" : "No";
  }},
  { label: "Allergens", get: (slug: string) => {
    const item = getItemBySlug(slug);
    if (!item) return "Not verified";
    if (item.allergens.length > 0) return item.allergens.join(", ");
    return item.nutritionSourceUrl ? "None" : "Not verified";
  }},
  { label: "Serving", get: (slug: string) => {
    const item = getItemBySlug(slug);
    return item?.servingInfo ?? "Not verified";
  }},
];

/**
 * Side-by-side comparison table.
 *
 * Selection source: an explicit `?ids=` share link wins when present.
 * Otherwise the table reads the compare tray's localStorage selection
 * (key `tbm-compare`, see lib/compare.ts) on mount, so opening /us/compare
 * from the header nav shows the same items the tray shows — previously
 * this page only read `?ids=` and always showed "No items selected yet"
 * when opened from the nav.
 */
export default function CompareTable({ initialSlugs }: { initialSlugs: string[] }) {
  // The tray selection is external state (localStorage), so it is read with
  // useSyncExternalStore rather than a setState-in-effect. An explicit
  // ?ids= share link wins when present; otherwise the tray selection is
  // used, so opening /us/compare from the header nav shows the same items
  // the tray shows.
  const storedJson = useSyncExternalStore(subscribeCompare, getCompareSnapshot, () => "[]");
  const storedSlugs: string[] = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(storedJson);
      return Array.isArray(parsed)
        ? parsed.filter((s): s is string => typeof s === "string")
        : [];
    } catch {
      return [];
    }
  }, [storedJson]);
  const slugs = initialSlugs.length > 0 ? initialSlugs : storedSlugs;

  const items = slugs.map((s) => getItemBySlug(s)).filter((i) => i !== undefined);

  if (items.length === 0) {
    return (
      <div className="mt-8 rounded-md border border-[#E7DED2] bg-white p-6">
        <p className="font-semibold">No items selected yet.</p>
        <p className="mt-2 text-sm text-[#6B6259]">
          Browse the menu and use “Add to compare” on up to three items, or share a link like{" "}
          <code className="rounded-sm bg-[#F3EEFB] px-1 py-0.5 text-xs">/us/compare?ids=slug-one,slug-two</code>.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">
            Browse the full menu →
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 overflow-x-auto rounded-md border border-[#E7DED2] bg-white" tabIndex={0} role="region" aria-label="Side-by-side comparison table — scroll sideways to see all items">
      <table className="w-full min-w-[560px] text-sm">
        <caption className="sr-only">Side-by-side comparison of selected items</caption>
        <thead>
          <tr className="border-b border-[#E7DED2] bg-[#FDF8F0]">
            <th scope="col" className="px-4 py-3 text-left font-bold">Item</th>
            {items.map((item) => (
              <th key={item.slug} scope="col" className="px-4 py-3 text-left font-bold">
                <Link href={`/us/item/${item.slug}`} className="text-[#5E2B97] hover:underline">
                  {item.name}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.label} className="border-b border-[#E7DED2] last:border-0">
              <th scope="row" className="px-4 py-3 text-left font-semibold text-[#6B6259]">{row.label}</th>
              {items.map((item) => (
                <td key={item.slug} className="px-4 py-3 font-medium">{row.get(item.slug)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
