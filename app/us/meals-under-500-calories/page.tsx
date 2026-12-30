import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS, type MenuItem } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

const PATH = "/us/meals-under-500-calories";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Taco Bell Meals Under 500 Calories, Math Shown",
    description: "Main plus side plus drink combinations that stay under 500 verified calories at Taco Bell, with reference prices, exact totals and the arithmetic shown.",
    path: PATH,
    keywords: ["Taco Bell meal under 500 calories", "500 calorie Taco Bell meal", "low calorie Taco Bell meal"],
  });
}

const mid = (i: MenuItem) => (i.priceMin != null && i.priceMax != null ? (i.priceMin + i.priceMax) / 2 : null);

export default function Page() {
  const mains = UNIQUE_MENU_ITEMS.filter((i) => ["tacos", "burritos", "specialties", "chalupas", "bowls", "breakfast"].includes(i.category) && i.calories != null && mid(i) != null);
  const sides = UNIQUE_MENU_ITEMS.filter((i) => i.category === "sides" && i.calories != null && mid(i) != null);
  const drinks = UNIQUE_MENU_ITEMS.filter((i) => i.category === "drinks" && i.calories != null && i.calories <= 20 && mid(i) != null);
  type Meal = { main: MenuItem; side: MenuItem; drink: MenuItem; cal: number; price: number };
  const meals: Meal[] = [];
  for (const main of mains) for (const side of sides) for (const drink of drinks) {
    const cal = main.calories! + side.calories! + drink.calories!;
    if (cal <= 500) meals.push({ main, side, drink, cal, price: mid(main)! + mid(side)! + mid(drink)! });
  }
  meals.sort((a, b) => a.price - b.price);
  const shown: Meal[] = [];
  const usedMains = new Set<string>();
  for (const m of meals) { if (!usedMains.has(m.main.slug)) { shown.push(m); usedMains.add(m.main.slug); } if (shown.length >= 12) break; }
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const faqs = [
    { question: "Can you eat a full Taco Bell meal for under 500 calories?", answer: shown[0] ? `Yes. The cheapest combination we can build from verified figures is ${shown[0].main.name} + ${shown[0].side.name} + ${shown[0].drink.name} = ${shown[0].cal} calories, at about $${shown[0].price.toFixed(2)} using reference-price midpoints. ${meals.length} combinations in total stay at or under 500 calories.` : "No combination of verified figures currently stays under 500 calories." },
    { question: "How are these meals worked out?", answer: "Only dishes with a single verified calorie figure are used: a main (tacos, burritos, specialties, chalupas, bowls or breakfast), a side, and a drink listing 20 calories or fewer. Calories are added exactly as published; prices use the midpoint of each reference range, so your local total will differ." },
    { question: "Why are combos and Luxe Boxes not included?", answer: "Combos publish calorie ranges because sides and drinks vary, so they cannot be added up honestly to a single total. Building the meal from single-figure items keeps every total exact." },
    { question: "Is a 500-calorie meal enough food?", answer: "That depends on you and your day; this page is arithmetic, not nutrition advice. Check protein and sodium on each item page, and use the high-protein, low-calorie guide if protein matters more than the calorie cap." },
    { question: "What if I want a bigger budget or calorie cap?", answer: "The meal builder works to a dollar budget instead of a calorie cap, and the lowest-calorie guide ranks every dish so you can build your own combination." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Meals under 500 calories", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Meals under 500 calories" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell meals under 500 calories</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">A main, a side and a low-calorie drink can stay under 500 calories at Taco Bell — <strong>{meals.length} combinations</strong> do, using only verified single calorie figures. Below are the 12 cheapest, one per main dish, with the arithmetic shown. Prices are reference-range midpoints and vary by location.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated ? formatDate(updated) : "Not verified"}. Page published 18 December 2026. Sources: tacobell.com listings and Taco Bell nutrition table (Nutritionix) via our menu data.</p>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 className="text-xl font-extrabold">12 cheapest meals at or under 500 calories</h2>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Meals under 500 calories table">
          <table className="w-full min-w-[640px] border-collapse text-sm">
          <caption className="sr-only">Meals under 500 calories</caption>
            <thead><tr className="border-b border-[#E7DED2] text-left text-[#6B6259]"><th scope="col" className="py-2.5 pr-3 font-semibold">#</th><th scope="col" className="py-2.5 pr-3 font-semibold">Meal (main + side + drink)</th><th scope="col" className="py-2.5 pr-3 text-right font-semibold">Calories</th><th scope="col" className="py-2.5 pr-3 text-right font-semibold">Est. price</th></tr></thead>
            <tbody>{shown.map((m, idx) => (
              <tr key={`${m.main.slug}-${m.side.slug}-${m.drink.slug}`} className="border-b border-[#E7DED2] last:border-0">
                <td className="py-2.5 pr-3 font-bold">{idx + 1}</td>
                <td className="py-2.5 pr-3"><Link href={`/us/item/${m.main.slug}`} className="font-semibold text-[#5E2B97] hover:underline">{m.main.name}</Link> ({m.main.calories}) + <Link href={`/us/item/${m.side.slug}`} className="font-semibold text-[#5E2B97] hover:underline">{m.side.name}</Link> ({m.side.calories}) + <Link href={`/us/item/${m.drink.slug}`} className="font-semibold text-[#5E2B97] hover:underline">{m.drink.name}</Link> ({m.drink.calories})</td>
                <td className="py-2.5 pr-3 text-right font-semibold">{m.cal} cal</td>
                <td className="py-2.5 pr-3 text-right font-semibold">${m.price.toFixed(2)}</td>
              </tr>))}</tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-[#6B6259]">Estimated price = midpoint of each item&apos;s reference range, before tax. Swap in any drink from the <Link href="/us/sugar-free-drinks" className="font-semibold text-[#5E2B97] hover:underline">sugar-free drinks list</Link>, or build to a budget with the <Link href="/us/meal-builder" className="font-semibold text-[#5E2B97] hover:underline">meal builder</Link>. Protein-focused readers should see <Link href="/us/high-protein-low-calorie" className="font-semibold text-[#5E2B97] hover:underline">high-protein, low-calorie dishes</Link>.</p>
      </section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => (<div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>))}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell, not medical advice, and this site takes no orders.</p>
      <RelatedGuides current={PATH} />
      <div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
