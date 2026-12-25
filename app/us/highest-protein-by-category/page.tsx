import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS, type MenuItem } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";
const PATH = "/us/highest-protein-by-category";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ title: "Highest Protein Taco Bell Item in Every Category", description: "The highest-protein Taco Bell dish in each menu category, from verified protein figures, with reference prices and calories for every winner.", path: PATH, keywords: ["highest protein Taco Bell by category", "Taco Bell protein menu categories", "most protein Taco Bell taco burrito"] });
}
export default function Page() {
  const rows = CATEGORIES.map((c) => {
    const items = UNIQUE_MENU_ITEMS.filter((i) => i.category === c.slug && i.nutrition.protein != null).sort((a, b) => b.nutrition.protein! - a.nutrition.protein!);
    return items[0] ? { category: c, item: items[0] as MenuItem } : null;
  }).filter((r): r is { category: (typeof CATEGORIES)[number]; item: MenuItem } => r != null);
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const faqs = [
    { question: "How is each category winner chosen?", answer: "One dish per category is selected by verified protein grams only. Categories with no verified protein figure are omitted rather than estimated." },
    { question: "Why not just use the full-menu ranking?", answer: "A full-menu ranking is dominated by a few categories. This page answers the narrower question inside a section of the menu: what has the most verified protein here?" },
    { question: "Do prices affect the ranking?", answer: "No. Reference prices are shown for context and vary by location; selection uses verified protein only." },
    { question: "Are combos, boxes and party packs included?", answer: "They appear only if their category has a verified protein figure. Range-only or missing figures are not treated as exact numbers." },
    { question: "Where can I see every dish?", answer: "Open the full menu or the category page, where every dish keeps its own price, calorie and nutrition detail." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Highest protein by category", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "Highest-protein Taco Bell item in every category", path: PATH, items: rows.map((r) => ({ name: r.item.name, path: `/us/item/${r.item.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Highest protein by category" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Highest-protein Taco Bell item in every category</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">Menu hubs often highlight a protein anchor per section; this page does it from verified data only — <strong>one highest-protein dish per category</strong>, so a taco is compared with tacos and a bowl with bowls, not with a party pack.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated ? formatDate(updated) : "Not verified"}. Page published 25 December 2026. Sources: tacobell.com listings and Taco Bell nutrition table (Nutritionix) via our menu data.</p>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"><h2 className="text-xl font-extrabold">One verified protein winner per category</h2>
        <div className="mt-4"><GuideTable headers={["Protein", "Reference price", "Calories"]} showCategory rows={rows.map((r) => ({ href: `/us/item/${r.item.slug}`, name: r.item.name, category: r.category.name, values: [`${r.item.nutrition.protein}g`, priceRangeLabel(r.item), caloriesLabel(r.item)] }))} /></div>
        <p className="mt-3 text-sm text-[#6B6259]">Browse the <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">full menu</Link>, or compare efficiency in <Link href="/us/highest-protein" className="font-semibold text-[#5E2B97] hover:underline">protein per dollar</Link>.</p></section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => <div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>)}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell, not medical advice, and this site takes no orders.</p>
      <RelatedGuides current={PATH} /><div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
