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
const PATH = "/uk/vegetarian-guide";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ title: "Taco Bell UK Vegetarian Guide: Dishes and Prices", description: "Every vegetarian Taco Bell UK dish in our verified data, cheapest first, with kcal and Just Eat delivery reference prices. Vegan limits stated.", path: PATH, keywords: ["Taco Bell UK vegetarian", "Taco Bell vegetarian UK menu", "vegetarian Taco Bell UK options"], locale: "en_GB" });
}
const cat = (s: string) => UK_CATEGORIES.find((c) => c.slug === s)?.name ?? s;
export default function Page() {
  const veg = UNIQUE_UK_MENU_ITEMS.filter((i) => i.vegetarian).sort((a, b) => (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity));
  const cheapest = veg.find((i) => i.priceMin != null);
  const updated = latestVerified(UNIQUE_UK_MENU_ITEMS);
  const faqs = [
    { question: "What vegetarian dishes does Taco Bell UK have?", answer: `Our verified UK data lists ${veg.length} vegetarian dishes. The official Vegetarian category holds six of them; the table on this page gathers every vegetarian dish across categories, cheapest reference price first.` },
    { question: "What is the cheapest vegetarian item at Taco Bell UK?", answer: cheapest ? `By delivery reference price, the ${cheapest.name} at ${priceRangeLabel(cheapest)}. In-store prices may be lower.` : "No vegetarian dish currently has a verified reference price." },
    { question: "Are Taco Bell UK vegetarian items vegan?", answer: "Not automatically. Vegetarian dishes may contain cheese, sour cream, egg or other dairy. Nothing here is labelled certified vegan; use the UK vegan guide for ordering limits and confirm ingredients in store or in the app." },
    { question: "Are the prices official UK prices?", answer: "No. Taco Bell UK publishes no prices on its website. Every £ figure is a Just Eat Holborn delivery reference price, labelled as such." },
    { question: "What about allergens and cross-contact?", answer: "Declared allergens from official ingredient statements are shown on item pages and counted in the UK allergen guide. Cross-contact is possible, so confirm before ordering if allergies matter." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/uk" }, { name: "UK vegetarian guide", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "Vegetarian Taco Bell UK dishes", path: PATH, items: veg.slice(0, 20).map((i) => ({ name: i.name, path: `/uk/item/${i.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/uk" }, { label: "UK vegetarian guide" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell UK vegetarian guide</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">The UK Vegetarian category lists six dishes, but vegetarian choices sit in other categories too. This guide gathers <strong>all {veg.length} vegetarian dishes</strong> in our verified UK data, cheapest delivery reference price first{cheapest ? <>, starting with {cheapest.name} at {priceRangeLabel(cheapest)}</> : null}.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Data last verified: {updated ? formatDateGB(updated) : "Not verified"}. Page published 25 December 2026. Sources: tacobell.co.uk listings, official UK nutrition table (Nutritionix), and Just Eat Holborn delivery reference prices.</p>
      <UkPriceNote />
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"><h2 className="text-xl font-extrabold">Every vegetarian UK dish, cheapest first</h2>
        <div className="mt-4"><GuideTable headers={["Reference price", "Calories"]} showCategory rows={veg.map((i) => ({ href: `/uk/item/${i.slug}`, name: i.name, category: cat(i.category), values: [priceRangeLabel(i), caloriesLabel(i)] }))} /></div>
        <p className="mt-3 text-sm text-[#6B6259]">Vegetarian is not the same as vegan: see the <Link href="/uk/vegan-guide" className="font-semibold text-[#5E2B97] hover:underline">UK vegan guide</Link>, the <Link href="/uk/menu/vegetarian-cravings" className="font-semibold text-[#5E2B97] hover:underline">official Vegetarian category</Link>, and the <Link href="/uk/allergen-guide" className="font-semibold text-[#5E2B97] hover:underline">UK allergen guide</Link>.</p></section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => <div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>)}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell and this site takes no orders. Reference prices vary by location.</p>
      <RelatedGuides current={PATH} /><div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
