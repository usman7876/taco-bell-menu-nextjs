import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

const PATH = "/us/prices-explained";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Taco Bell Prices Explained: Why Prices Vary by Location",
    description: "Why Taco Bell prices differ by restaurant, what our reference price ranges mean, and how to check the exact price for your restaurant before you order.",
    path: PATH,
    keywords: ["why do Taco Bell prices vary", "Taco Bell price differences", "Taco Bell reference prices"],
  });
}

export default function Page() {
  const priced = UNIQUE_MENU_ITEMS.filter((i) => i.priceMin != null);
  const ranges = priced.filter((i) => i.priceMax != null && i.priceMax > i.priceMin!);
  const widest = [...ranges].sort((a, b) => (b.priceMax! - b.priceMin!) - (a.priceMax! - a.priceMin!)).slice(0, 10);
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const faqs = [
    { question: "Why is there no single national Taco Bell price?", answer: "Taco Bell restaurants are franchised and set their own prices, so the same dish can cost different amounts in different places. That is why this site shows a reference price range instead of pretending one price applies everywhere." },
    { question: "What does a reference price range mean on this site?", answer: `It is the lowest-to-highest price seen for that dish in Taco Bell's own US listings when our data was checked. ${ranges.length} of the ${priced.length} priced dishes show a range; the rest showed one listed price. Your local price can sit inside or outside the range.` },
    { question: "How can I check the exact price near me?", answer: "Use Taco Bell's own website or app with your restaurant selected, or check the menu board in store. Those are the prices you will actually pay; this independent guide cannot set or guarantee them." },
    { question: "Do delivery prices match in-store prices?", answer: "Not necessarily. Delivery menus are priced separately and can be higher, and delivery fees and taxes may be added. Compare the delivery total with the in-store price before ordering." },
    { question: "Why do some dishes have no price here?", answer: `${UNIQUE_MENU_ITEMS.length - priced.length} dishes have no verified price in our data, so their pages say "Not verified" rather than guessing. A missing price never means the dish is free or unavailable.` },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Prices explained", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "Widest Taco Bell reference price ranges", path: PATH, items: widest.map((i) => ({ name: i.name, path: `/us/item/${i.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Prices explained" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell prices explained</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">There is no single national Taco Bell price. Restaurants are franchised and set their own prices, so this guide shows <strong>reference price ranges</strong> from Taco Bell&apos;s own US listings — {ranges.length} of {priced.length} priced dishes vary enough to need a range. Use them to compare dishes and estimate an order, then confirm the exact price for your restaurant before ordering.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated ? formatDate(updated) : "Not verified"}. Page published 18 December 2026. Sources: tacobell.com listings recorded in our menu data.</p>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 className="text-xl font-extrabold">Dishes with the widest reference price ranges</h2>
        <p className="mt-2 text-sm text-[#6B6259]">The gap between the lowest and highest listed price is largest for boxes and packs, where contents and local pricing differ most. A wide range is a warning to check your local price, not a promise of the low end.</p>
        <div className="mt-4"><GuideTable headers={["Reference price", "Range width", "Calories"]} showCategory rows={widest.map((i) => ({ href: `/us/item/${i.slug}`, name: i.name, category: CATEGORIES.find((c) => c.slug === i.category)?.name ?? i.category, values: [priceRangeLabel(i), `$${(i.priceMax! - i.priceMin!).toFixed(2)}`, caloriesLabel(i)] }))} /></div>
      </section>
      <section className="mt-8 max-w-3xl space-y-3 text-sm leading-relaxed text-[#6B6259]">
        <h2 className="text-xl font-extrabold text-[#232323]">How to use these prices</h2>
        <p>Compare dishes against each other with the ranges, budget with the high end, and treat the low end as the best case. For the full list see the <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">US menu with prices</Link>, the <Link href="/us/deals" className="font-semibold text-[#5E2B97] hover:underline">deals and value guide</Link>, or build an order inside a budget with the <Link href="/us/meal-builder" className="font-semibold text-[#5E2B97] hover:underline">meal builder</Link>. UK readers should use the <Link href="/uk/prices-explained" className="font-semibold text-[#5E2B97] hover:underline">UK prices explained page</Link>, because UK reference prices come from a different source.</p>
      </section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => (<div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>))}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell and this site takes no orders. Prices exclude tax and vary by location.</p>
      <RelatedGuides current={PATH} />
      <div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
