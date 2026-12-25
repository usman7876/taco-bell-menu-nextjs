import type { Metadata } from "next";
import Link from "next/link";
import { UK_CATEGORIES, UNIQUE_UK_MENU_ITEMS } from "@/lib/data/menu-uk";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDateGB, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import UkPriceNote from "@/components/UkPriceNote";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";
const PATH = "/uk/highest-protein";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ title: "Taco Bell UK Highest Protein Items, Ranked", description: "Taco Bell UK dishes ranked by verified protein from the official nutrition table, with kcal and Just Eat delivery reference prices shown.", path: PATH, keywords: ["Taco Bell UK highest protein", "Taco Bell UK protein", "high protein Taco Bell UK"], locale: "en_GB" });
}
const cat = (s: string) => UK_CATEGORIES.find((c) => c.slug === s)?.name ?? s;
export default function Page() {
  const withProtein = UNIQUE_UK_MENU_ITEMS.filter((i) => i.nutrition.protein != null);
  const rows = [...withProtein].sort((a, b) => b.nutrition.protein! - a.nutrition.protein!).slice(0, 20);
  const top = rows[0]; const updated = latestVerified(UNIQUE_UK_MENU_ITEMS);
  const faqs = [
    { question: "Which Taco Bell UK item has the most protein?", answer: top ? `Among dishes with a single verified protein figure, the ${top.name} leads with ${top.nutrition.protein}g protein. Variant dishes publish protein ranges instead and are not ranked as exact numbers.` : "No UK dish currently has a verified protein figure." },
    { question: "Why are some meals missing from the ranking?", answer: `Protein is verified as a single figure for ${withProtein.length} of ${UNIQUE_UK_MENU_ITEMS.length} UK dishes. Meals with filling, side and size choices publish ranges, so ranking them by one number would be misleading.` },
    { question: "Are the prices official UK prices?", answer: "No. Taco Bell UK publishes no prices on its website. Every £ figure is a Just Eat Holborn delivery reference price, labelled as such; in-store prices may be lower." },
    { question: "Where is the full UK nutrition picture?", answer: "The UK nutrition guide explains kcal, protein and salt coverage from the official table, and each item page shows its own verified figures or Not verified." },
    { question: "Does highest protein mean healthiest?", answer: "No. Protein is one number; check kcal, salt, allergens and ingredients on the item page before deciding." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/uk" }, { name: "UK highest protein", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "Highest-protein Taco Bell UK items", path: PATH, items: rows.map((i) => ({ name: i.name, path: `/uk/item/${i.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/uk" }, { label: "UK highest protein" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell UK highest-protein items</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">{top ? <><strong>{top.name}</strong> leads the verified single-figure ranking with {top.nutrition.protein}g protein. </> : null}This page ranks the {withProtein.length} UK dishes with a single verified protein figure from the official nutrition table. Variant meals with protein ranges are explained, not forced into an exact ranking.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Data last verified: {updated ? formatDateGB(updated) : "Not verified"}. Page published 25 December 2026. Sources: Taco Bell UK official nutrition table (Nutritionix) and Just Eat Holborn delivery reference prices.</p>
      <UkPriceNote />
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"><h2 className="text-xl font-extrabold">Top 20 UK dishes by verified protein</h2>
        <div className="mt-4"><GuideTable headers={["Protein", "Reference price", "Calories"]} showCategory rows={rows.map((i) => ({ href: `/uk/item/${i.slug}`, name: i.name, category: cat(i.category), values: [`${i.nutrition.protein}g`, priceRangeLabel(i), caloriesLabel(i)] }))} /></div>
        <p className="mt-3 text-sm text-[#6B6259]">See the <Link href="/uk/nutrition-guide" className="font-semibold text-[#5E2B97] hover:underline">UK nutrition guide</Link> for coverage and salt, or <Link href="/uk/deals" className="font-semibold text-[#5E2B97] hover:underline">UK cheapest items</Link> for value.</p></section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => <div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>)}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell and this site takes no orders. Reference prices vary by location.</p>
      <RelatedGuides current={PATH} /><div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
