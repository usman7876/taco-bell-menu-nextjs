import Link from "next/link";
import type { UKMenuItem } from "@/lib/data/menu-uk";
import { UK_CATEGORIES, ukItemPageSlug } from "@/lib/data/menu-uk";
import { caloriesLabel, hasCalorieInfo, priceRangeLabel } from "@/lib/format";

/**
 * Item card for UK dishes. Mirrors components/ItemCard.tsx, but links to
 * /uk/item/ and /uk/menu/ pages and carries no photo: Taco Bell UK
 * publishes no menu photos and this site has no UK illustrations, so the
 * card shows a plain initial tile instead of a picture. There is no
 * compare button — the compare tool is US-only.
 */
export default function UkItemCard({ item }: { item: UKMenuItem }) {
  const category = UK_CATEGORIES.find((c) => c.slug === item.category);
  // Link to the canonical item page: a fan-/veg-/value- cross-listing
  // points at its home dish page (2027-01-01 audit).
  const href = `/uk/item/${ukItemPageSlug(item)}`;
  const initial = item.name.trim().charAt(0).toUpperCase() || "T";

  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-[#E7DED2] bg-white">
      <Link href={href} aria-label={item.name} className="block">
        <div
          role="img"
          aria-label={`No photo available for ${item.name}`}
          className="flex aspect-[4/3] w-full items-center justify-center bg-[#F3EEFB] text-4xl font-extrabold text-[#5E2B97]"
        >
          <span aria-hidden="true">{initial}</span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#A64D1B]">
          {category ? (
            <Link href={`/uk/menu/${category.slug}`} className="hover:underline">{category.name}</Link>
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
            <dt className="text-[#6B6259]">Delivery reference price</dt>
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
        {item.isNew ? (
          <p className="mt-1 inline-block w-fit rounded-sm bg-[#E9B44C]/30 px-2 py-0.5 text-xs font-bold text-[#7A5A00]">
            New
          </p>
        ) : null}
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
        </div>
      </div>
    </article>
  );
}
