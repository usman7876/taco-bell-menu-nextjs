"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { MenuItem } from "@/lib/data/menu";
import { CATEGORIES, itemPageSlug } from "@/lib/data/menu";
import { caloriesLabel, hasCalorieInfo, priceRangeLabel } from "@/lib/format";
import { COMPARE_EVENT, readCompare, toggleCompare } from "@/lib/compare";
import ItemImage from "./ItemImage";

export default function ItemCard({ item }: { item: MenuItem }) {
  const [inCompare, setInCompare] = useState(false);

  useEffect(() => {
    const sync = () => setInCompare(readCompare().includes(item.slug));
    sync();
    window.addEventListener(COMPARE_EVENT, sync);
    return () => window.removeEventListener(COMPARE_EVENT, sync);
  }, [item.slug]);

  const category = CATEGORIES.find((c) => c.slug === item.category);
  // Link to the canonical item page: a veg-/value- cross-listing points
  // at its home dish page (2027-01-01 audit). The compare tray keeps
  // item.slug, which the compare tool resolves either way.
  const href = `/us/item/${itemPageSlug(item)}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-[#E7DED2] bg-white">
      <Link href={href} aria-label={item.name} className="block">
        <ItemImage item={item} />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#A64D1B]">
          {category ? (
            <Link href={`/us/menu/${category.slug}`} className="hover:underline">{category.name}</Link>
          ) : (
            item.category
          )}
        </p>
        <h3 className="mt-1 text-lg font-bold leading-snug">
          <Link href={href} className="hover:text-[#5E2B97] hover:underline">
            {item.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-[#6B6259]">{item.description}</p>
        <dl className="mt-3 space-y-1 text-sm">
          <div className="flex justify-between gap-2">
            <dt className="text-[#6B6259]">Reference price range</dt>
            <dd className="font-semibold">{priceRangeLabel(item)}</dd>
          </div>
          {hasCalorieInfo(item) ? (
            <div className="flex justify-between gap-2">
              <dt className="text-[#6B6259]">Calories</dt>
              <dd className="font-semibold">{caloriesLabel(item)}</dd>
            </div>
          ) : null}
          {item.vegetarian === true ? (
            <div className="flex justify-between gap-2">
              <dt className="text-[#6B6259]">Vegetarian</dt>
              <dd className="font-semibold text-[#5E2B97]">Yes</dd>
            </div>
          ) : null}
        </dl>
        {item.isLimitedTime ? (
          <p className="mt-1 inline-block w-fit rounded-sm bg-[#E9B44C]/30 px-2 py-0.5 text-xs font-bold text-[#7A5A00]">
            Limited-time offer
          </p>
        ) : null}
        <div className="mt-4 flex gap-2 pt-1">
          <Link
            href={href}
            className="flex min-h-11 flex-1 items-center justify-center rounded-md bg-[#5E2B97] px-3 py-2 text-center text-sm font-semibold text-white hover:bg-[#4A2178]"
          >
            View item
          </Link>
          <button
            type="button"
            aria-pressed={inCompare}
            onClick={() => setInCompare(toggleCompare(item.slug).includes(item.slug))}
            className={`flex min-h-11 flex-1 items-center justify-center rounded-md border px-3 py-2 text-sm font-semibold ${
              inCompare
                ? "border-[#5E2B97] bg-[#F3EEFB] text-[#5E2B97]"
                : "border-[#E7DED2] text-[#1F1B24] hover:bg-[#FDF8F0]"
            }`}
          >
            {inCompare ? "In compare ✓" : "Add to compare"}
          </button>
        </div>
      </div>
    </article>
  );
}
