import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS, type MenuItem } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";
const PATH = "/us/lowest-calorie-by-category";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ title: "Lowest-Calorie Taco Bell Item in Every Category", description: "The lowest-calorie Taco Bell dish in each menu category, from verified single calorie figures, with reference prices for every category winner.", path: PATH, keywords: ["lowest calorie Taco Bell by category", "lightest Taco Bell items categories", "Taco Bell low calorie menu"] });
}
export default function Page() {
  const rows = CATEGORIES.map((c) => {
    const items = UNIQUE_MENU_ITEMS.filter((i) => i.category === c.slug && i.calories != null).sort((a, b) => a.calories! - b.calories!);
    return items[0] ? { category: c, item: items[0] as MenuItem } : null;
  }).filter((r): r is { category: (typeof CATEGORIES)[number]; item: MenuItem } => r != null);
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const faqs = [
    { question: "How is each category winner chosen?", answer: "One dish per category is selected by the lowest verified single calorie figure. Range-only figures are not treated as exact, and categories without a verified figure are omitted." },
    { question: "Why not just use the lowest-calorie ranking?", answer: "That ranking is dominated by drinks and sides. This page shows the lightest verified choice inside each section, including burritos, bowls and breakfast." },
    { question: "Do prices affect the ranking?", answer: "No. Reference prices are shown for context and vary by location; selection uses verified calories only." },
    { question: "Does lowest calorie mean healthiest?", answer: "No. Calories are one number. Check protein, sodium, allergens and ingredients on the item page before deciding." },
    { question: "Where can I build a full light meal?", answer: "Use the meals under 500 calories page for main, side and drink combinations with exact totals." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Lowest calorie by category", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "Lowest-calorie Taco Bell item in every category", path: PATH, items: rows.map((r) => ({ name: r.item.name, path: `/us/item/${r.item.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Lowest calorie by category" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Lowest-calorie Taco Bell item in every category</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">A full-menu lightest list is mostly drinks and sides. This page gives <strong>one lowest-calorie dish per category</strong> from verified single figures — the comparison that helps inside each section of the menu.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated ? formatDate(updated) : "Not verified"}. Page published 25 December 2026. Sources: tacobell.com listings and Taco Bell nutrition table (Nutritionix) via our menu data.</p>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"><h2 className="text-xl font-extrabold">One verified lightest dish per category</h2>
        <div className="mt-4"><GuideTable headers={["Calories", "Reference price"]} showCategory rows={rows.map((r) => ({ href: `/us/item/${r.item.slug}`, name: r.item.name, category: r.category.name, values: [caloriesLabel(r.item), priceRangeLabel(r.item)] }))} /></div>
        <p className="mt-3 text-sm text-[#6B6259]">See the <Link href="/us/lowest-calorie" className="font-semibold text-[#5E2B97] hover:underline">full lowest-calorie ranking</Link> or build a <Link href="/us/meals-under-500-calories" className="font-semibold text-[#5E2B97] hover:underline">meal under 500 calories</Link>.</p></section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => <div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>)}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell, not medical advice, and this site takes no orders.</p>
      <RelatedGuides current={PATH} /><div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
