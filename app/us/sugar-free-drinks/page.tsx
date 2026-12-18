import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

const PATH = "/us/sugar-free-drinks";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Sugar-Free Taco Bell Drinks: Zero-Sugar Options Listed",
    description: "Every Taco Bell drink with verified 0 g sugar, plus low-sugar options, with calories and reference prices from our checked US menu data for 2026.",
    path: PATH,
    keywords: ["sugar free Taco Bell drinks", "Taco Bell zero sugar drinks", "Taco Bell diet drinks"],
  });
}

export default function Page() {
  const drinks = UNIQUE_MENU_ITEMS.filter((i) => i.category === "drinks");
  const zeroSugar = drinks.filter((i) => i.nutrition.sugar === 0).sort((a, b) => (a.calories ?? 999) - (b.calories ?? 999));
  const lowSugar = drinks.filter((i) => i.nutrition.sugar != null && i.nutrition.sugar > 0 && i.nutrition.sugar <= 5).sort((a, b) => a.nutrition.sugar! - b.nutrition.sugar!);
  const unverified = drinks.filter((i) => i.nutrition.sugar == null);
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const faqs = [
    { question: "Does Taco Bell have sugar-free drinks?", answer: `Yes. ${zeroSugar.length} drinks in our data list a verified 0 g of sugar, including ${zeroSugar.slice(0, 3).map((i) => i.name).join(", ")}. Sizes matter: figures are for the listed serving on each item page.` },
    { question: "Are zero-sugar drinks also zero-calorie?", answer: "Not always. Some zero-sugar drinks still list a small calorie figure, and some drinks have no verified calorie figure at all. The table shows both numbers separately and says \"Not verified\" where we have no checked figure." },
    { question: "What about Baja Blast Zero Sugar?", answer: "It appears in the table only if its sugar figure is verified in our data. A drink with \"Zero Sugar\" in its name but no verified nutrition figure is listed as not verified rather than assumed to be 0 g." },
    { question: "Why are some drinks missing?", answer: `${unverified.length} of the ${drinks.length} drinks have no verified sugar figure, so they are excluded from both tables. Absence means not verified, not sugary.` },
    { question: "Where can I see all Taco Bell drinks?", answer: "The drinks category page lists every drink with reference prices and calories where verified, including the regular sugary options this page leaves out." },
  ];
  const rows = (list: typeof drinks) => list.map((i) => ({ href: `/us/item/${i.slug}`, name: i.name, category: "Drinks", values: [`${i.nutrition.sugar} g`, caloriesLabel(i), priceRangeLabel(i)] }));
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Sugar-free drinks", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "Sugar-free Taco Bell drinks", path: PATH, items: zeroSugar.map((i) => ({ name: i.name, path: `/us/item/${i.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Sugar-free drinks" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Sugar-free Taco Bell drinks</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">Taco Bell does serve sugar-free drinks: <strong>{zeroSugar.length} drinks</strong> in our checked data list a verified 0 g of sugar. This page lists them with calories and reference prices, plus the lowest-sugar alternatives. Drinks without a verified sugar figure are excluded, never assumed.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated ? formatDate(updated) : "Not verified"}. Page published 18 December 2026. Sources: tacobell.com listings and Taco Bell nutrition table (Nutritionix) via our menu data.</p>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 className="text-xl font-extrabold">Drinks with verified 0 g sugar</h2>
        <div className="mt-4"><GuideTable headers={["Sugar", "Calories", "Reference price"]} showCategory={false} rows={rows(zeroSugar)} /></div>
      </section>
      {lowSugar.length > 0 && (
        <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
          <h2 className="text-xl font-extrabold">Low-sugar drinks (1–5 g verified sugar)</h2>
          <div className="mt-4"><GuideTable headers={["Sugar", "Calories", "Reference price"]} showCategory={false} rows={rows(lowSugar)} /></div>
        </section>
      )}
      <p className="mt-4 max-w-3xl text-sm text-[#6B6259]">Serving sizes differ between drinks, so check the item page before comparing. See all options on the <Link href="/us/menu/drinks" className="font-semibold text-[#5E2B97] hover:underline">drinks menu</Link>, pair one with a <Link href="/us/low-carb" className="font-semibold text-[#5E2B97] hover:underline">low-carb dish</Link>, or check the <Link href="/us/lowest-calorie" className="font-semibold text-[#5E2B97] hover:underline">lowest-calorie ranking</Link>.</p>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => (<div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>))}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell, not medical advice, and this site takes no orders.</p>
      <RelatedGuides current={PATH} />
      <div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
