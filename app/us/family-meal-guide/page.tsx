import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

const PATH = "/us/family-meal-guide";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Taco Bell Family Sharing Meals — Compared by Price",
    description: "Feeding a family at Taco Bell: every party pack and sharing meal with contents, reference prices and per-item calories, compared honestly side by side.",
    path: PATH,
    keywords: ["Taco Bell family meal", "Taco Bell meal for family", "Taco Bell sharing packs"],
  });
}

export default function Page() {
  const packs = UNIQUE_MENU_ITEMS.filter((i) => i.category === "party-packs" && i.priceMin != null)
    .sort((a, b) => a.priceMin! - b.priceMin!);
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const faqs = [
    { question: "Does Taco Bell sell a family meal?", answer: `There is no single product called a family meal. The sharing range is the party packs: ${packs.length} packs with verified reference prices, from ${packs[0] ? priceRangeLabel(packs[0]) : "Not verified"} upward, including 12-taco boxes and taco-and-burrito packs. This page compares them side by side.` },
    { question: "How many people does a 12-taco party pack feed?", answer: "Taco Bell does not publish a serves figure, so this site does not invent one. Twelve tacos is three tacos each for four people or two each for six — how far that goes depends on appetites and what else you order." },
    { question: "Are party packs cheaper than ordering separately?", answer: "Compare the pack's reference price with the same items bought individually on their item pages. Because prices vary by location, the saving varies too; the catering page shows per-taco costs to make that comparison easier." },
    { question: "What about drinks and sides for a family order?", answer: "Some packs are food only. Check each pack's contents on its item page, then add drinks from the drinks menu and sides such as chips and dips. The meal builder can cost a full order inside a budget." },
    { question: "Is there a vegetarian family option?", answer: "Look for packs built on bean burritos or check whether items can be swapped for black beans on the item page. The vegetarian guide lists every vegetarian dish if you would rather build a family order item by item." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Family meal guide", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "Taco Bell party packs for families", path: PATH, items: packs.map((i) => ({ name: i.name, path: `/us/item/${i.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Family meal guide" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell family sharing meals, compared</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">Taco Bell sells no single &ldquo;family meal&rdquo; — the sharing range is its <Link href="/us/menu/party-packs" className="font-semibold text-[#5E2B97] hover:underline"><strong>party packs and family packs</strong></Link>. This guide lists all {packs.length} packs with verified reference prices, cheapest first, with what each contains and its per-item calories, so a family order can be planned without guessing.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated ? formatDate(updated) : "Not verified"}. Page published 18 December 2026. Source: tacobell.com listings via our menu data. Prices are reference ranges and vary by location.</p>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 className="text-xl font-extrabold">All party packs, cheapest first</h2>
        <div className="mt-4"><GuideTable headers={["Reference price", "Calories", "Contents listed"]} showCategory={false} rows={packs.map((i) => ({ href: `/us/item/${i.slug}`, name: i.name, category: "Party Packs", values: [priceRangeLabel(i), caloriesLabel(i), i.contents?.length ? `${i.contents.length} items` : "See item page"] }))} /></div>
        <p className="mt-3 text-sm text-[#6B6259]">Calories for packs are listed per taco or per item, not per pack — the item page shows exactly what is inside. For group orders beyond a family, see the <Link href="/us/catering" className="font-semibold text-[#5E2B97] hover:underline">catering and party packs guide</Link>; for smaller budgets see <Link href="/us/meal-deals-under-10-dollars" className="font-semibold text-[#5E2B97] hover:underline">meal deals under $10</Link> and the <Link href="/us/kids-menu" className="font-semibold text-[#5E2B97] hover:underline">kids picks page</Link>.</p>
      </section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => (<div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>))}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell and this site takes no orders. Availability varies by location.</p>
      <RelatedGuides current={PATH} />
      <div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
