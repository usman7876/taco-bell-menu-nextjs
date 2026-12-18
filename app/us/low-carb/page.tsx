import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

const PATH = "/us/low-carb";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Low-Carb Taco Bell Options Ranked by Verified Carbs",
    description: "Taco Bell dishes with the fewest verified carbs, ranked lowest first, with calories, protein and reference prices shown. No dish is called keto here.",
    path: PATH,
    keywords: ["low carb Taco Bell", "Taco Bell low carb options", "lowest carb Taco Bell items"],
  });
}

export default function Page() {
  const withCarbs = UNIQUE_MENU_ITEMS.filter((i) => i.nutrition.carbohydrates != null && i.category !== "drinks");
  const ranked = [...withCarbs].sort((a, b) => a.nutrition.carbohydrates! - b.nutrition.carbohydrates!).slice(0, 20);
  const mains = ranked.filter((i) => !["sides", "desserts"].includes(i.category));
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const faqs = [
    { question: "What is the lowest-carb food at Taco Bell?", answer: ranked[0] ? `Among dishes with verified carbohydrate figures, the ${ranked[0].name} lists the fewest at ${ranked[0].nutrition.carbohydrates} g of carbs. Drinks are excluded from this ranking; the sugar-free drinks guide covers those.` : "No dish currently has a verified carbohydrate figure." },
    { question: "Is low-carb the same as keto at Taco Bell?", answer: "No. This page simply ranks verified carb grams. Taco Bell publishes no keto menu or certification, and whether a dish fits a keto diet depends on your whole day's intake. Our keto page explains that distinction in more detail." },
    { question: "How can I lower the carbs in a Taco Bell order?", answer: "Choose dishes that already list fewer carbs, and check each item page for listed customization options such as Fresco style or protein swaps. Customizing changes the published figures, and this site does not estimate customized nutrition." },
    { question: "Why are some dishes missing from the ranking?", answer: `${UNIQUE_MENU_ITEMS.length - withCarbs.length} dishes either are drinks or have no verified carbohydrate figure, so they are left out rather than estimated. Combos and party packs publish calorie ranges and often lack single-figure nutrition.` },
    { question: "Where do the carb figures come from?", answer: "From Taco Bell's own nutrition table (Nutritionix), recorded in our menu data with its verification date. Figures are for standard builds; sizes and customization change them." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Low-carb options", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "Lowest-carb Taco Bell dishes", path: PATH, items: ranked.map((i) => ({ name: i.name, path: `/us/item/${i.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Low-carb options" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Low-carb Taco Bell options</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">{ranked[0] ? <>The lowest-carb food with a verified figure is the <strong>{ranked[0].name}</strong> at {ranked[0].nutrition.carbohydrates} g of carbs. </> : null}This page ranks the 20 lowest-carb dishes (drinks excluded) from {withCarbs.length} dishes with verified carbohydrate data. It is a ranking of grams, not a diet claim — no dish here is called keto or low-carb certified.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated ? formatDate(updated) : "Not verified"}. Page published 18 December 2026. Source: Taco Bell nutrition table (Nutritionix) via our menu data.</p>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 className="text-xl font-extrabold">20 dishes with the fewest verified carbs</h2>
        <div className="mt-4"><GuideTable headers={["Carbs", "Calories", "Protein", "Reference price"]} showCategory rows={ranked.map((i) => ({ href: `/us/item/${i.slug}`, name: i.name, category: CATEGORIES.find((c) => c.slug === i.category)?.name ?? i.category, values: [`${i.nutrition.carbohydrates} g`, i.calories != null ? `${i.calories} cal` : "Not verified", i.nutrition.protein != null ? `${i.nutrition.protein} g` : "Not verified", priceRangeLabel(i)] }))} /></div>
        <p className="mt-3 text-sm text-[#6B6259]">Small sides rank well on grams alone, so read the calorie and protein columns too. {mains.length} of these 20 are mains rather than sides or desserts. For the stricter question see the <Link href="/us/keto" className="font-semibold text-[#5E2B97] hover:underline">keto guide</Link>; for drinks see <Link href="/us/sugar-free-drinks" className="font-semibold text-[#5E2B97] hover:underline">sugar-free drinks</Link>; full nutrition is on the <Link href="/us/nutrition" className="font-semibold text-[#5E2B97] hover:underline">nutrition page</Link>.</p>
      </section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => (<div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>))}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell, not medical advice, and this site takes no orders.</p>
      <RelatedGuides current={PATH} />
      <div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
