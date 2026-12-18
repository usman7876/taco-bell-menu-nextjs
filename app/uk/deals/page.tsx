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

const PATH = "/uk/deals";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Taco Bell UK Deals and Cheapest Items, Reference Prices",
    description: "The cheapest Taco Bell UK dishes and best-value meals by delivery reference price, with calories. No promo codes, just the standard menu compared honestly.",
    path: PATH,
    keywords: ["Taco Bell UK deals", "cheapest Taco Bell UK items", "Taco Bell UK value menu prices"],
    locale: "en_GB",
  });
}

export default function Page() {
  const priced = UNIQUE_UK_MENU_ITEMS.filter((i) => i.priceMin != null);
  const cheapest = [...priced].sort((a, b) => a.priceMin! - b.priceMin!).slice(0, 15);
  const meals = priced.filter((i) => ["meals", "groups", "value-menu"].includes(i.category))
    .sort((a, b) => a.priceMin! - b.priceMin!).slice(0, 10);
  const updated = latestVerified(UNIQUE_UK_MENU_ITEMS);
  const faqs = [
    { question: "What is the cheapest item at Taco Bell UK?", answer: cheapest[0] ? `By delivery reference price, the ${cheapest[0].name} at ${priceRangeLabel(cheapest[0])}. Reference prices come from one London branch's Just Eat listing, so your local in-store price may be lower.` : "No UK dish currently has a verified reference price." },
    { question: "Does Taco Bell UK have a value menu?", answer: "Yes — the Cravings Value range is the UK value menu. Its dishes appear in the meals and value table on this page and on the value menu category page." },
    { question: "Are these official Taco Bell UK prices?", answer: "No. Taco Bell UK publishes no prices on its website. Every £ figure here is a Just Eat Holborn delivery reference price, labelled as such, and delivery prices are higher than in-store prices." },
    { question: "Do you list Taco Bell UK promo codes or app offers?", answer: "No. This site does not publish promo codes, and app offers change too quickly to verify honestly. Check the Taco Bell app for current offers; use this page to compare standard menu value." },
    { question: "How can I spend less on a Taco Bell UK order?", answer: "Compare meals against buying items separately, check the value range first, and remember delivery reference prices overstate in-store cost. The UK prices explained page shows how our figures were collected." },
  ];
  const rows = (list: typeof priced) => list.map((i) => ({ href: `/uk/item/${i.slug}`, name: i.name, category: UK_CATEGORIES.find((c) => c.slug === i.category)?.name ?? i.category, values: [priceRangeLabel(i), caloriesLabel(i)] }));
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/uk" }, { name: "UK deals and cheapest items", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "Cheapest Taco Bell UK items", path: PATH, items: cheapest.map((i) => ({ name: i.name, path: `/uk/item/${i.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/uk" }, { label: "UK deals and cheapest items" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell UK deals and cheapest items</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">{cheapest[0] ? <>The cheapest dish by reference price is the <strong>{cheapest[0].name}</strong> at {priceRangeLabel(cheapest[0])}. </> : null}This page ranks the cheapest UK dishes and the best-value meals from {priced.length} dishes with a delivery reference price. No promo codes — just the standard menu compared honestly.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Data last verified: {updated ? formatDateGB(updated) : "Not verified"}. Page published 18 December 2026.</p>
      <UkPriceNote />
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 className="text-xl font-extrabold">15 cheapest UK dishes by reference price</h2>
        <div className="mt-4"><GuideTable headers={["Reference price", "Calories"]} showCategory rows={rows(cheapest)} /></div>
      </section>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 className="text-xl font-extrabold">Cheapest meals, groups and value items</h2>
        <div className="mt-4"><GuideTable headers={["Reference price", "Calories"]} showCategory rows={rows(meals)} /></div>
        <p className="mt-3 text-sm text-[#6B6259]">Meal calorie ranges depend on filling, side and drink choices. See the <Link href="/uk/menu/value-menu" className="font-semibold text-[#5E2B97] hover:underline">UK value menu</Link>, <Link href="/uk/prices-explained" className="font-semibold text-[#5E2B97] hover:underline">UK prices explained</Link>, and the <Link href="/uk/nutrition-guide" className="font-semibold text-[#5E2B97] hover:underline">UK nutrition guide</Link>.</p>
      </section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => (<div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>))}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell and this site takes no orders. Reference prices vary by location.</p>
      <RelatedGuides current={PATH} />
      <div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
