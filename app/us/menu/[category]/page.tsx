import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, getItemsByCategory } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import CategoryAnswerTable from "@/components/CategoryAnswerTable";
import MenuBrowser from "@/components/MenuBrowser";
import { ReviewedBy } from "@/components/AuthorBox";
import AdSlot from "@/components/AdSlot";
import { ADSENSE_SLOTS } from "@/lib/site";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

/** Pre-suffix title (≤60 chars): "Taco Bell {Category} Menu — Prices & Calories (US)". */
function categoryTitle(slug: string, name: string): string {
  if (slug === "crunchwraps") return "Taco Bell Crunchwrap Menu — Prices & Calories (US)";
  if (slug === "vegetarian-options") return "Taco Bell Vegetarian Menu — Prices & Calories (US)";
  // "Value Menu" already ends in "Menu": "Taco Bell Value Menu Menu"
  // would repeat the word (fixed Phase 6, 2026-11-26).
  if (slug === "value-menu") return "Taco Bell Value Menu — Prices & Calories (US)";
  return `Taco Bell ${name} Menu — Prices & Calories (US)`;
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) return {};
  // Meta description = first sentence of the category intro (120–160 chars,
  // verified when the intros were written); fall back to shortDescription.
  const description = cat.intro
    ? `${cat.intro.split(". ")[0]}.`
    : cat.shortDescription;
  // Keyword: "Taco Bell {Name} menu" — except the Value Menu category,
  // whose name already ends in "Menu" ("Taco Bell Value Menu menu" would
  // be malformed). "Taco Bell Value Menu items" also keeps it distinct
  // from the deals page, which owns "Taco Bell Value Menu" (lib/seo.ts).
  const keyword = cat.name.endsWith("Menu")
    ? `Taco Bell ${cat.name} items`
    : `Taco Bell ${cat.name} menu`;
  return pageMetadata({
    title: categoryTitle(cat.slug, cat.name),
    description,
    path: `/us/menu/${cat.slug}`,
    keywords: [keyword, "Taco Bell prices", "Taco Bell calories"],
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();
  const items = getItemsByCategory(cat.slug);
  const updated = latestVerified(items);

  const prices = items.map((i) => i.priceMin).filter((p): p is number => p != null);
  const priceRange =
    prices.length > 0
      ? `$${Math.min(...prices).toFixed(2)} – $${Math.max(...items.map((i) => i.priceMax ?? i.priceMin ?? 0)).toFixed(2)}`
      : "Not verified";
  const cals = items.map((i) => i.calories).filter((c): c is number => c != null);
  const calorieRange =
    cals.length > 0 ? `${Math.min(...cals)} – ${Math.max(...cals)} cal` : "Not verified";
  const faqs = cat.faqs ?? [];
  // The most recently verified item in this category: its own official
  // source link is shown in the Sources & verification section below, so
  // the category page carries a real source link with a date — the same
  // pattern as the item pages — instead of a bare "Last verified" date.
  const latestItem = [...items].sort((a, b) =>
    (b.verificationDate || b.lastUpdated).localeCompare(a.verificationDate || a.lastUpdated),
  )[0];

  return (
    <div>
      {/* BreadcrumbList matching the visible trail: Home > Full Menu > Category. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/us" },
              { name: "Full Menu", path: "/us/menu" },
              { name: cat.name, path: `/us/menu/${cat.slug}` },
            ]),
          ),
        }}
      />
      {faqs.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
        />
      ) : null}
      <Breadcrumbs
        items={[
          { label: "Home", href: "/us" },
          { label: "Full Menu", href: "/us/menu" },
          { label: cat.name },
        ]}
      />
      <h1 className="text-3xl font-extrabold sm:text-4xl">{cat.name}</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">{cat.shortDescription}</p>
      {cat.intro ? (
        <p className="mt-2 max-w-3xl text-[#6B6259]">{cat.intro}</p>
      ) : null}
      <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 rounded-md border border-[#E7DED2] bg-white p-4 text-sm">
        <div>
          <dt className="font-semibold text-[#6B6259]">Items</dt>
          <dd className="font-bold">{items.length}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#6B6259]">Reference price range</dt>
          <dd className="font-bold">{priceRange}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#6B6259]">Calorie range</dt>
          <dd className="font-bold">{calorieRange}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#6B6259]">Last verified</dt>
          <dd className="font-bold">{updated ? formatDate(updated) : "Not verified"}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-[#6B6259]">
        Prices are reference price ranges and vary by location.
      </p>

      {/* Sources & verification: the same pattern as the item pages — a
          visible source link with its date, plus the editor's name. */}
      <section aria-labelledby="sources-heading" className="mt-6 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="sources-heading" className="text-xl font-extrabold">Sources &amp; verification</h2>
        <p className="mt-3 text-sm text-[#6B6259]">
          Last verified:{" "}
          <span className="font-semibold text-[#1F1B24]">{updated ? formatDate(updated) : "Not verified"}</span>
          {" · Source: "}
          <a
            href="https://www.tacobell.com/food"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5E2B97] hover:underline"
          >
            Taco Bell&apos;s official menu (tacobell.com/food) ↗
          </a>
        </p>
        {latestItem ? (
          <p className="mt-3 text-sm text-[#6B6259]">
            Most recently checked item:{" "}
            <Link href={`/us/item/${latestItem.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
              {latestItem.name}
            </Link>
            {" — "}
            <a href={latestItem.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5E2B97] hover:underline">
              View source ↗
            </a>
            {" "}(checked {formatDate(latestItem.verificationDate)})
          </p>
        ) : null}
        <p className="mt-3 text-sm text-[#6B6259]">
          Nutrition and allergen figures come from Taco Bell&apos;s own nutrition table (Nutritionix) where
          listed. Every item page in this category links to its own source, so any figure can be checked.
        </p>
        <div className="mt-3">
          <ReviewedBy />
        </div>
      </section>

      {/* Answer-first table: price, calories, vegetarian and allergens for
          every item in this category, above the cards. Sortable by price
          and by calories; shows the same entries as the cards below. */}
      <section aria-labelledby="answer-table-heading" className="mt-8">
        <h2 id="answer-table-heading" className="text-2xl font-extrabold">
          {cat.name} at a glance
        </h2>
        <p className="mt-1 text-sm text-[#6B6259]">
          Every item in this category with its reference price, calories, vegetarian status and
          allergens. Tap a column heading to sort by price or calories.
        </p>
        <div className="mt-4">
          <CategoryAnswerTable items={items} categoryName={cat.name} lastVerified={updated} />
        </div>
      </section>

      {/* AdSense slot (category page) — one slot only, after the answer
          table and before the item cards. Renders nothing visible until a
          publisher ID and slot ID are configured; see ADSENSE.md. */}
      <AdSlot slotId={ADSENSE_SLOTS.category} className="mt-8" />

      <h2 className="sr-only">{cat.name} items</h2>
      <div className="mt-8">
        <MenuBrowser items={items} categories={CATEGORIES} />
      </div>

      {items.length === 0 ? (
        <p className="mt-6 rounded-md border border-[#E7DED2] bg-white p-6 text-center text-[#6B6259]">
          No items verified in this category yet.
        </p>
      ) : null}

      {/* More guides: data-driven rankings that cover the whole menu. */}
      <section aria-labelledby="guides-heading" className="mt-12">
        <h2 id="guides-heading" className="text-2xl font-extrabold">More guides</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Link href="/us/best-value" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Best value: most calories per dollar</h3>
            <p className="mt-2 text-sm text-[#6B6259]">Every dish ranked by calories per dollar, from verified prices and calories.</p>
          </Link>
          <Link href="/us/lowest-calorie" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Lowest-calorie items</h3>
            <p className="mt-2 text-sm text-[#6B6259]">Every dish ranked by verified calories, lowest first.</p>
          </Link>
          <Link href="/us/highest-protein" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Highest protein per dollar</h3>
            <p className="mt-2 text-sm text-[#6B6259]">Every dish with verified protein ranked by grams of protein per dollar.</p>
          </Link>
        </div>
      </section>

      {faqs.length > 0 ? (
        <section aria-labelledby="faq-heading" className="mt-12">
          <h2 id="faq-heading" className="text-2xl font-extrabold">
            Frequently asked questions
          </h2>
          <div className="mt-4 space-y-4">
            {faqs.map((f) => (
              <div key={f.question}>
                <h3 className="text-lg font-bold">{f.question}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
