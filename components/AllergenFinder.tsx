"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { priceRangeLabel, caloriesLabel } from "@/lib/format";

// Interactive allergen finder: pick an allergen and see three honest
// groups, computed in the browser from the site's verified menu data.
// 1. Dishes whose VERIFIED allergen list (Taco Bell's own nutrition
//    table) does not contain the allergen. This is never labelled
//    "safe" — a verified list is not a guarantee, and cross-contact
//    in a working kitchen is real.
// 2. Dishes whose verified list does contain it.
// 3. Dishes with no verified allergen data at all — shown separately
//    as "not verified", never mixed into group 1.
// The default allergen is Milk, so the server-rendered page already
// shows real results before any clicking.

const ALLERGENS = Array.from(
  new Set(UNIQUE_MENU_ITEMS.flatMap((i) => i.allergens)),
).sort((a, b) => {
  // Most common first: Milk, Gluten, Wheat, Eggs, Soy, MSG.
  const count = (x: string) =>
    UNIQUE_MENU_ITEMS.filter((i) => i.allergens.includes(x)).length;
  return count(b) - count(a) || a.localeCompare(b);
});

export default function AllergenFinder() {
  const [allergen, setAllergen] = useState("Milk");

  const { without, withAllergen, unverified, verifiedCount } = useMemo(() => {
    const verified = UNIQUE_MENU_ITEMS.filter((i) => i.allergens.length > 0);
    const byName = (a: (typeof UNIQUE_MENU_ITEMS)[number], b: typeof a) =>
      a.name.localeCompare(b.name);
    return {
      without: verified.filter((i) => !i.allergens.includes(allergen)).sort(byName),
      withAllergen: verified.filter((i) => i.allergens.includes(allergen)).sort(byName),
      unverified: UNIQUE_MENU_ITEMS.filter((i) => i.allergens.length === 0).sort(byName),
      verifiedCount: verified.length,
    };
  }, [allergen]);

  const btnCls = (active: boolean) =>
    `min-h-11 rounded-md border px-4 py-2 text-sm font-bold ${
      active
        ? "border-[#5E2B97] bg-[#5E2B97] text-white"
        : "border-[#E7DED2] bg-white text-[#1F1B24] hover:border-[#5E2B97]"
    }`;

  return (
    <div>
      <fieldset className="rounded-md border border-[#E7DED2] bg-white p-4">
        <legend className="px-1 text-sm font-bold text-[#1F1B24]">
          Allergen to avoid
        </legend>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose an allergen">
          {ALLERGENS.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAllergen(a)}
              aria-pressed={allergen === a}
              className={btnCls(allergen === a)}
            >
              {a}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#6B6259]">
          These are the allergens that appear in the verified data:{" "}
          {verifiedCount} of {UNIQUE_MENU_ITEMS.length} dishes have a verified
          allergen list from Taco Bell&apos;s own nutrition table. The other{" "}
          {unverified.length} are listed separately below as not verified —
          they are never shown as free of any allergen.
        </p>
      </fieldset>

      <section aria-labelledby="finder-without" className="mt-6 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="finder-without" className="text-xl font-extrabold">
          Verified allergen list does not include {allergen} ({without.length}{" "}
          {without.length === 1 ? "dish" : "dishes"})
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          A verified list without {allergen} is the strongest signal this site
          can give — it is still not a guarantee. Recipes change, and food is
          prepared in shared kitchens, so confirm with the restaurant before
          ordering if {allergen} is a health risk for you.
        </p>
        {without.length === 0 ? (
          <p className="mt-4 text-sm font-semibold text-[#232323]">
            No dish has a verified allergen list without {allergen}. Every
            verified list includes it, and the rest are not verified.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-[#E7DED2]">
            {without.map((item) => (
              <li key={item.slug} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm">
                <Link href={`/us/item/${item.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                  {item.name}
                </Link>
                <span className="text-[#6B6259]">
                  {priceRangeLabel(item)} · {caloriesLabel(item)} · verified
                  allergens: {item.allergens.join(", ")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="finder-with" className="mt-6 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="finder-with" className="text-xl font-extrabold">
          Verified allergen list includes {allergen} ({withAllergen.length}{" "}
          {withAllergen.length === 1 ? "dish" : "dishes"})
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          These dishes list {allergen} in Taco Bell&apos;s own nutrition table
          as checked for this site. Customizing a dish — Fresco style, for
          example — can remove some ingredients, but the allergen list for a
          customized build is not verified here.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          {withAllergen.map((item, i) => (
            <span key={item.slug}>
              {i > 0 ? " · " : ""}
              <Link href={`/us/item/${item.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                {item.name}
              </Link>
            </span>
          ))}
        </p>
      </section>

      <section aria-labelledby="finder-unverified" className="mt-6 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="finder-unverified" className="text-xl font-extrabold">
          Not verified — cannot confirm ({unverified.length} dishes)
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          These dishes have no verified allergen data on this site — combos and
          party packs are not in Taco Bell&apos;s nutrition table, and some
          newer items have not been added to it. Absence from the first list
          does not mean a dish contains {allergen}; it means nobody should
          guess. Ask the restaurant.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          {unverified.map((item, i) => (
            <span key={item.slug}>
              {i > 0 ? " · " : ""}
              <Link href={`/us/item/${item.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                {item.name}
              </Link>
            </span>
          ))}
        </p>
      </section>
    </div>
  );
}
