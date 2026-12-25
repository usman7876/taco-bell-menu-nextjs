import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS, type MenuItem } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";
const PATH = "/us/what-to-order-first-time";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ title: "What to Order at Taco Bell First Time, by Goal", description: "First Taco Bell order ideas by goal — cheapest filling, lightest, vegetarian and high-protein — computed from verified prices, calories and protein.", path: PATH, keywords: ["what to order at Taco Bell first time", "first time Taco Bell order", "Taco Bell beginner order"] });
}
const cat = (s: string) => CATEGORIES.find((c) => c.slug === s)?.name ?? s;
const mid = (i: MenuItem) => (i.priceMin != null && i.priceMax != null ? (i.priceMin + i.priceMax) / 2 : Infinity);
export default function Page() {
  const mains = UNIQUE_MENU_ITEMS.filter((i) => ["tacos", "burritos", "specialties", "chalupas", "bowls", "quesadillas", "crunchwraps"].includes(i.category) && i.calories != null && i.priceMin != null);
  const picks: Array<{ goal: string; item: MenuItem }> = [];
  const add = (goal: string, item: MenuItem | undefined) => { if (item && !picks.some((p) => p.item.slug === item.slug)) picks.push({ goal, item }); };
  add("Cheapest filling main (350+ cal)", [...mains].filter((i) => i.calories! >= 350).sort((a, b) => mid(a) - mid(b))[0]);
  add("Lightest main", [...mains].sort((a, b) => a.calories! - b.calories!)[0]);
  add("Cheapest vegetarian main", [...mains].filter((i) => i.vegetarian).sort((a, b) => mid(a) - mid(b))[0]);
  add("Most protein under $5 midpoint", [...mains].filter((i) => i.nutrition.protein != null && mid(i) < 5).sort((a, b) => b.nutrition.protein! - a.nutrition.protein!)[0]);
  add("Cheapest taco", [...mains].filter((i) => i.category === "tacos").sort((a, b) => mid(a) - mid(b))[0]);
  add("Cheapest burrito", [...mains].filter((i) => i.category === "burritos").sort((a, b) => mid(a) - mid(b))[0]);
  add("Cheapest Crunchwrap", [...mains].filter((i) => i.category === "crunchwraps").sort((a, b) => mid(a) - mid(b))[0]);
  add("Cheapest bowl", [...mains].filter((i) => i.category === "bowls").sort((a, b) => mid(a) - mid(b))[0]);
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const faqs = [
    { question: "What should I order at Taco Bell for the first time?", answer: "Pick by goal rather than by hype: the table gives a verified cheapest filling main, lightest main, cheapest vegetarian main and most-protein-under-$5 option, each computed from our menu data. No popularity ranking is claimed because we hold no sales data." },
    { question: "How were these first-order picks chosen?", answer: "Each row applies one stated rule to verified prices, calories, protein or vegetarian status. Reference prices vary by location, so the cheapest row at your restaurant may differ." },
    { question: "Is there a classic first order?", answer: "A Crunchy Taco is the simplest starting point in format, and its price and calories are on its item page. This page does not call any dish most popular, because that would need sales data we do not have." },
    { question: "What if I am vegetarian?", answer: "Start with the cheapest vegetarian main in the table, then use the vegetarian guide for every meat-free dish and the vegetarian-vs-vegan page if dairy matters." },
    { question: "How do I keep the first order cheap?", answer: "Compare the under-$3 and under-$5 guides, check the value menu category, and use the meal builder to add a side and drink inside a budget." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "What to order first time", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd({ name: "First Taco Bell order by goal", path: PATH, items: picks.map((p) => ({ name: p.item.name, path: `/us/item/${p.item.slug}` })) })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "What to order first time" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">What to order at Taco Bell the first time</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">First visit? Choose by goal, not by hype. Every pick below is <strong>computed from verified prices, calories, protein or vegetarian status</strong> — no popularity claims, because this site holds no sales data.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated ? formatDate(updated) : "Not verified"}. Page published 25 December 2026. Sources: tacobell.com listings and Taco Bell nutrition table (Nutritionix) via our menu data.</p>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"><h2 className="text-xl font-extrabold">First order by goal</h2>
        <div className="mt-4"><GuideTable headers={["Goal", "Reference price", "Calories"]} showCategory rows={picks.map((p) => ({ href: `/us/item/${p.item.slug}`, name: p.item.name, category: cat(p.item.category), values: [p.goal, priceRangeLabel(p.item), caloriesLabel(p.item)] }))} /></div>
        <p className="mt-3 text-sm text-[#6B6259]">Then narrow it down with the <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">full menu</Link>, <Link href="/us/vegetarian-guide" className="font-semibold text-[#5E2B97] hover:underline">vegetarian guide</Link> or <Link href="/us/meal-builder" className="font-semibold text-[#5E2B97] hover:underline">meal builder</Link>.</p></section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => <div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>)}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell, not medical advice, and this site takes no orders.</p>
      <RelatedGuides current={PATH} /><div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
