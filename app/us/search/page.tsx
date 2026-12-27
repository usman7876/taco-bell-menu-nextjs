import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, MENU_ITEMS, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { formatDate, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import SearchBox from "@/components/SearchBox";
import ItemCard from "@/components/ItemCard";

export const metadata: Metadata = {
  title: "Search the Taco Bell Menu (US)",
  description:
    "Search the US Taco Bell menu by name, category or ingredient, with reference prices, calories and vegetarian filters for 152 dishes.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  // Hyphens/apostrophes in queries ("crunchy-taco") match spaced names.
  const normalize = (s: string) => s.toLowerCase().replace(/[-_]+/g, " ").replace(/[’']/g, "");
  const query = normalize(q.trim());

  // Search by name, category name and ingredient, over unique dishes only
  // (the same dish cross-listed in vegetarian-options / value-menu must
  // appear once, not once per category).
  const results = query
    ? UNIQUE_MENU_ITEMS.filter((item) => {
        const category = CATEGORIES.find((c) => c.slug === item.category);
        const haystack = normalize(
          [item.name, item.slug, category?.name ?? "", item.description, ...item.ingredients].join(" "),
        );
        return query.split(/\s+/).every((word) => haystack.includes(word));
      })
    : [];
  const updated = latestVerified(MENU_ITEMS);

  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Search" }]} />
      <h1 className="text-3xl font-extrabold">
        {q ? <>Search results for “{q}”</> : "Search the menu"}
      </h1>
      <p className="mt-2 text-[#6B6259]">
        {q
          ? `${results.length} ${results.length === 1 ? "result" : "results"} — searching item names, categories and ingredients.`
          : "Type a name, category or ingredient to search the US menu."}
      </p>
      <p className="mt-1 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <div className="mt-6 max-w-2xl">
        <SearchBox placeholder="Search by name, category, or ingredient…" />
      </div>

      {q && results.length === 0 ? (
        <div className="mt-8 rounded-md border border-[#E7DED2] bg-white p-6">
          <p className="font-semibold">No items matched “{q}”.</p>
          <p className="mt-2 text-sm text-[#6B6259]">
            Try a shorter search, a category name such as “Tacos”, or an ingredient such as “beans”.
          </p>
          <p className="mt-4 text-sm">
            <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">
              Browse the full menu →
            </Link>
          </p>
        </div>
      ) : null}

      {results.length > 0 ? (
        <>
          <h2 className="sr-only">Search results</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((item) => (
              <ItemCard key={item.slug} item={item} />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
