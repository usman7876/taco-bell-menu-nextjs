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

const PATH = "/uk/nutrition-guide";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Taco Bell UK Nutrition Guide: Calories, Protein and Salt",
    description: "Taco Bell UK nutrition explained: which dishes have verified kcal, protein and salt from the official table, and the lowest-calorie UK options ranked.",
    path: PATH,
    keywords: ["Taco Bell UK nutrition", "Taco Bell UK calories", "Taco Bell UK protein"],
    locale: "en_GB",
  });
}

export default function Page() {
  const total = UNIQUE_UK_MENU_ITEMS.length;
  const withKcal = UNIQUE_UK_MENU_ITEMS.filter((i) => i.calories != null || (i.calorieRange && !i.calorieRange.startsWith("Not verified")));
  const withProtein = UNIQUE_UK_MENU_ITEMS.filter((i) => i.nutrition.protein != null);
  const lowest = UNIQUE_UK_MENU_ITEMS.filter((i) => i.calories != null && i.category !== "drinks")
    .sort((a, b) => a.calories! - b.calories!).slice(0, 15);
  const updated = latestVerified(UNIQUE_UK_MENU_ITEMS);
  const faqs = [
    { question: "Where does Taco Bell UK nutrition data come from?", answer: "From Taco Bell UK's official nutrition table (Nutritionix), linked from tacobell.co.uk. Energy is published in kJ and kcal, with fat, saturates, carbohydrates, sugars, fibre, protein and salt in grams." },
    { question: "Why do some UK dishes show a calorie range?", answer: "Because the official table lists variants — different fillings, sides or sizes — with different figures. This site keeps the full range instead of picking one number that would be wrong for other variants." },
    { question: "Why is salt shown in grams, not sodium?", answer: "The UK table publishes salt in grams, so that is what we show. We never convert it to sodium milligrams, because a converted figure would look more precise than the source." },
    { question: "Which UK dishes have no verified nutrition?", answer: `${total - withKcal.length} of the ${total} UK dishes have no verified kcal figure in our data, and a few published figures were withheld where the official table contradicted itself. Those pages say "Not verified" rather than estimating.` },
    { question: "Do UK prices come from the same source?", answer: "No. Taco Bell UK publishes no prices, so £ figures here are Just Eat Holborn delivery reference prices, labelled on every page. The UK prices explained page covers the method." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/uk" }, { name: "UK nutrition guide", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "Lowest-calorie Taco Bell UK dishes", path: PATH, items: lowest.map((i) => ({ name: i.name, path: `/uk/item/${i.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/uk" }, { label: "UK nutrition guide" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell UK nutrition guide</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">Of the {total} UK dishes on this site, <strong>{withKcal.length} have a verified kcal figure or range</strong> and {withProtein.length} have verified protein, all from Taco Bell UK&apos;s official nutrition table. This guide explains how to read those figures and lists the lowest-calorie dishes with a single verified figure.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Data last verified: {updated ? formatDateGB(updated) : "Not verified"}. Page published 18 December 2026. Sources: tacobell.co.uk and the official UK Nutritionix table via our menu data.</p>
      <UkPriceNote />
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 className="text-xl font-extrabold">Lowest-calorie UK dishes (single verified figure)</h2>
        <div className="mt-4"><GuideTable headers={["Calories", "Protein", "Reference price"]} showCategory rows={lowest.map((i) => ({ href: `/uk/item/${i.slug}`, name: i.name, category: UK_CATEGORIES.find((c) => c.slug === i.category)?.name ?? i.category, values: [caloriesLabel(i), i.nutrition.protein != null ? `${i.nutrition.protein} g` : "Not verified", priceRangeLabel(i)] }))} /></div>
        <p className="mt-3 text-sm text-[#6B6259]">Variant dishes with calorie ranges are excluded from this ranking so every figure compared is exact. See the full <Link href="/uk/menu" className="font-semibold text-[#5E2B97] hover:underline">UK menu</Link>, the <Link href="/uk/allergen-guide" className="font-semibold text-[#5E2B97] hover:underline">UK allergen guide</Link>, and <Link href="/uk/prices-explained" className="font-semibold text-[#5E2B97] hover:underline">why UK prices are reference prices</Link>.</p>
      </section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => (<div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>))}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell, not medical advice, and this site takes no orders. Cross-contact can occur; check with the restaurant for allergy needs.</p>
      <RelatedGuides current={PATH} />
      <div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
