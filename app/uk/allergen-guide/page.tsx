import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_UK_MENU_ITEMS } from "@/lib/data/menu-uk";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDateGB, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

const PATH = "/uk/allergen-guide";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Taco Bell UK Allergen Guide: Declared Allergens by Dish",
    description: "Which allergens Taco Bell UK declares in each dish, from official ingredient statements, with coverage counts, honest limits and cross-contact warnings.",
    path: PATH,
    keywords: ["Taco Bell UK allergens", "Taco Bell allergen information UK", "Taco Bell UK gluten"],
    locale: "en_GB",
  });
}

export default function Page() {
  const total = UNIQUE_UK_MENU_ITEMS.length;
  const verified = UNIQUE_UK_MENU_ITEMS.filter((i) => i.allergensVerified);
  const counts = new Map<string, number>();
  for (const i of verified) for (const a of i.allergens) counts.set(a, (counts.get(a) ?? 0) + 1);
  const rows = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const noneDeclared = verified.filter((i) => i.allergens.length === 0);
  const updated = latestVerified(UNIQUE_UK_MENU_ITEMS);
  const faqs = [
    { question: "Where do Taco Bell UK allergen declarations come from?", answer: "From Taco Bell UK's official ingredient statements (Nutritionix), which list explicit CONTAINS declarations per dish. This site copies those declarations into each item page and keeps \"may contain\" warnings separate." },
    { question: "Which allergen is declared most often?", answer: rows[0] ? `${rows[0][0]}, declared in ${rows[0][1]} of the ${verified.length} dishes with verified allergen data. The table on this page counts every declared allergen across the UK menu.` : "No verified allergen data is currently available." },
    { question: "Does \"no allergens declared\" mean a dish is safe for me?", answer: "No. It means the official statement declares none of the tracked allergens for that dish. Cross-contact can still occur in a shared kitchen, recipes change, and only the restaurant can advise on your allergy. Never treat this guide as a guarantee." },
    { question: "Why do some UK dishes have no allergen information?", answer: `${total - verified.length} of the ${total} UK dishes had no official declaration we could verify, so their pages say allergens are not verified. We do not infer allergens from ingredient names.` },
    { question: "Is Taco Bell UK suitable for coeliac diets?", answer: "Taco Bell UK's own disclaimer does not recommend its food for people with coeliac disease because of cross-contact risk. Wheat and barley are declared in several staples, including seasoned fries and rice in our data." },
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/uk" }, { name: "UK allergen guide", path: PATH }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/uk" }, { label: "UK allergen guide" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell UK allergen guide</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">Allergen declarations are verified for <strong>{verified.length} of {total} UK dishes</strong>, from Taco Bell UK&apos;s official ingredient statements. This guide counts how often each allergen is declared, so you can see at a glance which ingredients run through the menu. It is a guide, never a guarantee — cross-contact can occur.</p>
      <p className="mt-2 text-sm text-[#6B6259]">Data last verified: {updated ? formatDateGB(updated) : "Not verified"}. Page published 18 December 2026. Source: official UK ingredient statements (Nutritionix) via our menu data.</p>
      <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 className="text-xl font-extrabold">How often each allergen is declared</h2>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Allergen declaration counts table">
          <table className="w-full min-w-[420px] border-collapse text-sm">
          <caption className="sr-only">Declared allergen counts across the UK menu</caption>
            <thead><tr className="border-b border-[#E7DED2] text-left text-[#6B6259]"><th scope="col" className="py-2.5 pr-3 font-semibold">Allergen</th><th scope="col" className="py-2.5 pr-3 text-right font-semibold">Dishes declaring it</th><th scope="col" className="py-2.5 pr-3 text-right font-semibold">Share of verified dishes</th></tr></thead>
            <tbody>{rows.map(([name, count]) => (
              <tr key={name} className="border-b border-[#E7DED2] last:border-0"><td className="py-2.5 pr-3 font-semibold">{name}</td><td className="py-2.5 pr-3 text-right font-semibold">{count}</td><td className="py-2.5 pr-3 text-right">{verified.length ? Math.round((count / verified.length) * 100) : 0}%</td></tr>
            ))}</tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-[#6B6259]">{noneDeclared.length} verified dishes declare none of the tracked allergens; each item page shows its own declaration and any &ldquo;may contain&rdquo; warning. See also the <Link href="/uk/nutrition-guide" className="font-semibold text-[#5E2B97] hover:underline">UK nutrition guide</Link>, the <Link href="/uk/vegan-guide" className="font-semibold text-[#5E2B97] hover:underline">UK vegan guide</Link>, and the full <Link href="/uk/menu" className="font-semibold text-[#5E2B97] hover:underline">UK menu</Link>.</p>
      </section>
      <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map((f) => (<div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>))}</div></section>
      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell and this site takes no orders. If you have an allergy, confirm with the restaurant before ordering.</p>
      <RelatedGuides current={PATH} />
      <div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy /></div>
    </div>
  );
}
