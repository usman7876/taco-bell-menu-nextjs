import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";
const PATH = "/us/high-protein-under-5-dollars";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ title: "High-Protein Taco Bell Under $5, Ranked by Protein", description: "Taco Bell dishes with verified protein and a reference-price midpoint under $5, ranked by protein grams with calories and price ranges shown.", path: PATH, keywords: ["high protein Taco Bell under $5", "Taco Bell protein under 5 dollars", "cheap high protein Taco Bell"] });
}
const cat = (s: string) => CATEGORIES.find((c) => c.slug === s)?.name ?? s;
export default function Page() {
  const rows = UNIQUE_MENU_ITEMS.filter((i) => i.nutrition.protein != null && i.priceMin != null && i.priceMax != null && (i.priceMin + i.priceMax) / 2 < 5).sort((a, b) => b.nutrition.protein! - a.nutrition.protein!).slice(0, 20);
  const top = rows[0]; const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const faqs = [
    { question: "What is the highest-protein Taco Bell item under $5?", answer: top ? `By verified protein and a reference-price midpoint under $5, the ${top.name} leads with ${top.nutrition.protein}g protein at ${priceRangeLabel(top)}. Your local price may be above or below $5.` : "No dish currently meets both verified tests." },
    { question: "Why use the midpoint of the price range?", answer: "Taco Bell prices vary by location and our data stores ranges. The midpoint is a transparent comparison rule, not a promise that every restaurant charges under $5." },
    { question: "How is this different from highest protein per dollar?", answer: "That page ranks value efficiency across all prices. This page applies a $5 budget ceiling first, then ranks total protein — a different ordering decision." },
    { question: "Are drinks and desserts included?", answer: "Only dishes with verified protein and price can rank. Anything without verified protein is excluded, never estimated." },
    { question: "What if my budget is different?", answer: "Use the meal builder for a full meal budget, or the under-$5 guide for every dish under that ceiling regardless of protein." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "High protein under $5", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "High-protein Taco Bell dishes under $5 midpoint", path: PATH, items: rows.map((i) => ({ name: i.name, path: `/us/item/${i.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "High protein under $5" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">High-protein Taco Bell under $5</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">{top ? <><strong>{top.name}</strong> leads with {top.nutrition.protein}g verified protein at {priceRangeLabel(top)}. </> : null}This ranking applies a budget first — reference-price midpoint under $5 — then sorts by total verified protein. It is distinct from <Link href="/us/highest-protein" className="font-semibold text-[#5E2B97] hover:underline">protein per dollar</Link>, which measures efficiency at any price.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated ? formatDate(updated) : "Not verified"}. Page published 25 December 2026. Sources: tacobell.com listings and Taco Bell nutrition table (Nutritionix) via our menu data.</p>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"><h2 className="text-xl font-extrabold">Top 20 by protein under a $5 midpoint</h2>
        <div className="mt-4"><GuideTable headers={["Protein", "Reference price", "Calories"]} showCategory rows={rows.map((i) => ({ href: `/us/item/${i.slug}`, name: i.name, category: cat(i.category), values: [`${i.nutrition.protein}g`, priceRangeLabel(i), caloriesLabel(i)] }))} /></div>
        <p className="mt-3 text-sm text-[#6B6259]">Prices vary by location. For a complete meal, try the <Link href="/us/meal-builder" className="font-semibold text-[#5E2B97] hover:underline">meal builder</Link> or <Link href="/us/under-5-dollars" className="font-semibold text-[#5E2B97] hover:underline">every dish under $5</Link>.</p></section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => <div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>)}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell, not medical advice, and this site takes no orders.</p>
      <RelatedGuides current={PATH} /><div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
