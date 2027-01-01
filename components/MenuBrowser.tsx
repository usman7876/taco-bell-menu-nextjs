"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { MenuItem } from "@/lib/data/menu";
import { CATEGORIES, dedupeItems } from "@/lib/data/menu";
import { midPrice } from "@/lib/guides";

type Category = (typeof CATEGORIES)[number];
import ItemCard from "./ItemCard";

export type SortKey = "relevance" | "price-asc" | "price-desc" | "calories-asc" | "calories-desc";
export type PriceFilter = "all" | "under-2" | "2-5" | "5-plus";
export type CalorieFilter = "all" | "under-300" | "300-500" | "500-plus";

const SORT_LABELS: Record<SortKey, string> = {
  relevance: "Relevance",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  "calories-asc": "Calories: low to high",
  "calories-desc": "Calories: high to low",
};

function priceOf(item: MenuItem): number | null {
  return item.priceMin ?? item.priceMax ?? null;
}

// Price bands are matched on the item's FULL reference price range, not
// its low end: a band only matches when the whole range sits inside it.
// (Previously "Under $2" matched on priceMin, so a $1.79–$2.49 Crunchy Taco
// was listed under $2 even though its range exceeds $2.)
function priceMatches(item: MenuItem, price: PriceFilter): boolean {
  if (price === "all") return true;
  const min = item.priceMin;
  const max = item.priceMax;
  if (min == null || max == null) return false;
  if (price === "under-2") return max < 2;
  if (price === "2-5") return min >= 2 && max <= 5;
  return min >= 5; // "5-plus": the range starts at $5 or above.
}

function validPrice(v: string | null): PriceFilter {
  return v === "under-2" || v === "2-5" || v === "5-plus" ? v : "all";
}

function validCalories(v: string | null): CalorieFilter {
  return v === "under-300" || v === "300-500" || v === "500-plus" ? v : "all";
}

function validSort(v: string | null): SortKey {
  return v === "price-asc" ||
    v === "price-desc" ||
    v === "calories-asc" ||
    v === "calories-desc"
    ? v
    : "relevance";
}

function validMax(v: string | null): string {
  if (v == null || v.trim() === "") return "";
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? String(n) : "";
}

function validCategory(v: string | null, categories: Category[]): string {
  return v && (v === "all" || categories.some((c) => c.slug === v)) ? v : "all";
}

// Server-rendered by design (2026-11-26): the item list below is rendered
// by the server, not hidden behind a "Loading filters…" fallback. The old
// code wrapped the WHOLE browser (filters + list) in a Suspense boundary
// around useSearchParams(), and Next.js renders only the fallback in the
// HTML sent by the server — so search engines (and "View page source") saw
// no item list at all. Now useSearchParams() lives only in UrlStateReader,
// a tiny component that renders nothing: the Suspense boundary around it
// falls back to nothing, the list still renders on the server, and the
// filter values are read from the URL once, in the browser, after the page
// loads. The filters start at their defaults — which is exactly what the
// server renders. One trade-off: on a bookmarked filtered URL (e.g.
// /us/menu?price=under-2) the full list shows for a split second before
// the filter is applied.
function UrlStateReader({ onParams }: { onParams: (params: URLSearchParams) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    onParams(params);
  }, [params, onParams]);
  return null;
}
export default function MenuBrowser({
  items,
  categories,
  showCategoryFilter = false,
}: {
  items: MenuItem[];
  categories: Category[];
  showCategoryFilter?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();

  // Filter/sort state starts at the defaults, matching the server render.
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState<PriceFilter>("all");
  const [calories, setCalories] = useState<CalorieFilter>("all");
  const [vegOnly, setVegOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("relevance");
  // "Under $X": the visitor's own amount. A dish matches when the middle
  // of its reference price range (the average of its lowest and highest
  // listed prices) is at or under the amount. Empty means no limit.
  const [maxPrice, setMaxPrice] = useState("");
  // "New items only": dishes flagged isNew in the site's data (62 entries).
  const [newOnly, setNewOnly] = useState(false);
  // False until the browser has read the filter values out of the URL.
  // The URL-sync effect below must not run before that, or it would wipe
  // a bookmarked filtered URL back to the defaults.
  const [ready, setReady] = useState(false);

  // Apply the filter/sort state read from the URL (called once by
  // UrlStateReader after the page loads). Sets `ready`, so the sync
  // effect below skips its first run and only acts on later changes.
  const applyParams = useCallback(
    (params: URLSearchParams) => {
      setCategory(validCategory(params.get("category"), categories));
      setPrice(validPrice(params.get("price")));
      setCalories(validCalories(params.get("calories")));
      setVegOnly(params.get("veg") === "1");
      setSort(validSort(params.get("sort")));
      setMaxPrice(validMax(params.get("max")));
      setNewOnly(params.get("new") === "1");
      setReady(true);
    },
    [categories],
  );

  // Serialised filter/sort state for the URL (defaults omitted).
  const serialized = useMemo(() => {
    const p = new URLSearchParams();
    if (showCategoryFilter && category !== "all") p.set("category", category);
    if (price !== "all") p.set("price", price);
    if (calories !== "all") p.set("calories", calories);
    if (vegOnly) p.set("veg", "1");
    if (sort !== "relevance") p.set("sort", sort);
    if (maxPrice !== "") p.set("max", maxPrice);
    if (newOnly) p.set("new", "1");
    return p.toString();
  }, [category, price, calories, vegOnly, sort, maxPrice, newOnly, showCategoryFilter]);

  // Keep the URL in step with the controls (replace, no scroll, no new
  // history entry per change). The equality check stops update loops.
  // Skipped until `ready`, so a bookmarked filtered URL is not wiped.
  useEffect(() => {
    if (!ready) return;
    const current = window.location.search.replace(/^\?/, "");
    if (serialized === current) return;
    router.replace(serialized ? `${pathname}?${serialized}` : pathname, { scroll: false });
  }, [serialized, pathname, router, ready]);

  // De-duplicate first: the same dish cross-listed in vegetarian-options /
  // value-menu must appear once in this list, not once per category.
  const uniqueItems = useMemo(() => dedupeItems(items), [items]);

  const filtered = useMemo(() => {
    let list = [...uniqueItems];
    if (showCategoryFilter && category !== "all") list = list.filter((i) => i.category === category);
    if (price !== "all") list = list.filter((i) => priceMatches(i, price));
    if (calories !== "all") {
      list = list.filter((i) => {
        const c = i.calories;
        if (c == null) return false;
        if (calories === "under-300") return c < 300;
        if (calories === "300-500") return c >= 300 && c <= 500;
        return c > 500;
      });
    }
    if (vegOnly) list = list.filter((i) => i.vegetarian === true);
    // "Under $X" matches on the midpoint reference price, not the full
    // range: a dish counts when the middle of its range is at or under
    // the amount. Dishes with no verified price are not shown.
    const max = maxPrice === "" ? null : parseFloat(maxPrice);
    if (max != null && Number.isFinite(max) && max > 0) {
      list = list.filter((i) => {
        const mid = midPrice(i);
        return mid != null && mid <= max;
      });
    }
    if (newOnly) list = list.filter((i) => i.isNew === true);
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => (priceOf(a) ?? Infinity) - (priceOf(b) ?? Infinity));
        break;
      case "price-desc":
        list.sort((a, b) => (priceOf(b) ?? -Infinity) - (priceOf(a) ?? -Infinity));
        break;
      case "calories-asc":
        list.sort((a, b) => (a.calories ?? Infinity) - (b.calories ?? Infinity));
        break;
      case "calories-desc":
        list.sort((a, b) => (b.calories ?? -Infinity) - (a.calories ?? -Infinity));
        break;
    }
    return list;
  }, [uniqueItems, category, price, calories, vegOnly, sort, maxPrice, newOnly, showCategoryFilter]);

  const selectCls =
    "min-h-11 rounded-md border border-[#E7DED2] bg-white px-3 py-2 text-sm text-[#1F1B24]";

  return (
    <div>
      {/* Reads the URL's filter values after load; renders nothing, so the
          server HTML keeps the full item list (see note at the top). */}
      <Suspense fallback={null}>
        <UrlStateReader onParams={applyParams} />
      </Suspense>
      <fieldset className="rounded-md border border-[#E7DED2] bg-white p-4">
        <legend className="px-1 text-sm font-bold text-[#1F1B24]">Filter &amp; sort</legend>
        <div className="flex flex-wrap items-end gap-4">
          {showCategoryFilter ? (
            <div>
              <label htmlFor="filter-category" className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#6B6259]">
                Category
              </label>
              <select id="filter-category" value={category} onChange={(e) => setCategory(e.target.value)} className={selectCls}>
                <option value="all">All categories</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
          ) : null}
          <div>
            <label htmlFor="filter-price" className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#6B6259]">
              Price range
            </label>
            <select id="filter-price" value={price} onChange={(e) => setPrice(e.target.value as PriceFilter)} className={selectCls}>
              <option value="all">Any price</option>
              <option value="under-2">Under $2 — full range under $2</option>
              <option value="2-5">$2 – $5 — full range within $2–$5</option>
              <option value="5-plus">$5+ — range starts at $5 or above</option>
            </select>
          </div>
          <div>
            <label htmlFor="filter-calories" className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#6B6259]">
              Calories
            </label>
            <select id="filter-calories" value={calories} onChange={(e) => setCalories(e.target.value as CalorieFilter)} className={selectCls}>
              <option value="all">Any calories</option>
              <option value="under-300">Under 300</option>
              <option value="300-500">300 – 500</option>
              <option value="500-plus">500+</option>
            </select>
          </div>
          <div>
            <label htmlFor="filter-sort" className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#6B6259]">
              Sort by
            </label>
            <select id="filter-sort" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className={selectCls}>
              {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                <option key={k} value={k}>{SORT_LABELS[k]}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-max-price" className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#6B6259]">
              Under $ (your amount)
            </label>
            <div className="flex items-center gap-1">
              <span aria-hidden="true" className="text-sm font-bold text-[#1F1B24]">$</span>
              <input
                id="filter-max-price"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                placeholder="e.g. 3"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="min-h-11 w-24 rounded-md border border-[#E7DED2] bg-white px-3 py-2 text-sm text-[#1F1B24]"
              />
            </div>
          </div>
          <label htmlFor="filter-veg" className="flex cursor-pointer items-center gap-2 pb-2 text-sm font-semibold text-[#1F1B24]">
            <input
              id="filter-veg"
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => setVegOnly(e.target.checked)}
              className="h-4 w-4 accent-[#5E2B97]"
            />
            Vegetarian only
          </label>
          <label htmlFor="filter-new" className="flex cursor-pointer items-center gap-2 pb-2 text-sm font-semibold text-[#1F1B24]">
            <input
              id="filter-new"
              type="checkbox"
              checked={newOnly}
              onChange={(e) => setNewOnly(e.target.checked)}
              className="h-4 w-4 accent-[#5E2B97]"
            />
            New items only
          </label>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setPrice("all");
              setCalories("all");
              setVegOnly(false);
              setSort("relevance");
              setMaxPrice("");
              setNewOnly(false);
            }}
            className="mb-1 min-h-11 rounded-md border border-[#E7DED2] px-3 py-2 text-sm font-medium hover:bg-[#FDF8F0]"
          >
            Reset filters
          </button>
        </div>
        <p className="mt-3 text-xs text-[#6B6259]">
          Price filters match an item&apos;s full reference price range — an item is only listed
          under $2 if its whole range is under $2. The “Under $” amount box works differently: it
          matches the middle of the range (the average of the lowest and highest listed prices),
          so a dish counts when that middle is at or under your amount. “New items only” shows
          the dishes flagged as new in Taco Bell&apos;s own menu data. Filters and sorting are
          reflected in the page URL, so a filtered view can be shared or bookmarked.
        </p>
      </fieldset>

      {/* AI image label (2027-01-01 audit): card images are original
          AI-generated illustrations. Item pages already caption this;
          listing pages now state it once above the card grid. */}
      <p className="mt-6 text-xs text-[#6B6259]">
        Dish images are original AI-generated illustrations — not official Taco Bell photos.
      </p>

      <p className="mt-3 text-sm text-[#6B6259]" role="status" aria-live="polite">
        Showing {filtered.length} of {uniqueItems.length} unique item{uniqueItems.length === 1 ? "" : "s"}.
      </p>

      {filtered.length === 0 ? (
        <p className="mt-6 rounded-md border border-[#E7DED2] bg-white p-6 text-center text-[#6B6259]">
          No items match these filters. Try widening the price or calorie range, or clear the vegetarian filter.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <ItemCard key={item.slug} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
