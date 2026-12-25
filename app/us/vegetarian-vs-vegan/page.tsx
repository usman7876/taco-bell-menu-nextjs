import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";
const PATH="/us/vegetarian-vs-vegan";
export async function generateMetadata():Promise<Metadata>{return pageMetadata({title:"Taco Bell Vegetarian vs Vegan: The Difference",description:"Vegetarian vs vegan at Taco Bell explained: certified vegetarian dishes may contain dairy and eggs, while no dish is certified vegan. Counts and examples.",path:PATH,keywords:["Taco Bell vegetarian vs vegan","is Taco Bell vegetarian vegan","Taco Bell vegan vegetarian difference"]});}
const cat=(s:string)=>CATEGORIES.find(c=>c.slug===s)?.name??s;
export default function Page(){
 const veg=UNIQUE_MENU_ITEMS.filter(i=>i.vegetarian);
 const withAllergens=veg.filter(i=>i.nutritionSourceUrl);
 const milk=withAllergens.filter(i=>i.allergens.includes("Milk"));
 const egg=withAllergens.filter(i=>i.allergens.includes("Eggs")||i.allergens.includes("Egg"));
 const noMilkEgg=withAllergens.filter(i=>!i.allergens.includes("Milk")&&!i.allergens.includes("Eggs")&&!i.allergens.includes("Egg"));
 const shown=[...veg].sort((a,b)=>(a.priceMin??Infinity)-(b.priceMin??Infinity)).slice(0,20);
 const updated=latestVerified(UNIQUE_MENU_ITEMS);
 const faqs=[
  {question:"What is the difference between vegetarian and vegan at Taco Bell?",answer:`Vegetarian dishes contain no meat but may contain dairy and eggs. Vegan ordering also excludes dairy and eggs. This site lists ${veg.length} vegetarian dishes, and no dish is certified vegan in the data held here.`},
  {question:"Are Taco Bell vegetarian items vegan?",answer:`Not automatically. Of ${withAllergens.length} vegetarian dishes with a verified allergen list, ${milk.length} list Milk and ${egg.length} list Egg. Only ${noMilkEgg.length} list neither Milk nor Egg, and even that is not a vegan certification.`},
  {question:"How do I order a vegetarian dish without dairy?",answer:"Ask for Fresco style where offered, which replaces cheese and creamy sauces with pico de gallo, or ask for no cheese and no sour cream. Confirm ingredients and cross-contact with the restaurant; a customised dish is not certified vegan."},
  {question:"Where should I start?",answer:"Use the vegetarian guide for every meat-free dish, then the vegan guide for customisation guidance. The allergen finder shows which dishes have a verified list without a chosen allergen."},
  {question:"Can I rely on allergen lists for an allergy?",answer:"No. Allergen lists are a guide from published data, recipes change, and cross-contact can happen. Use Taco Bell's own allergen information and confirm before ordering."}];
 return <div>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(buildBreadcrumbJsonLd([{name:"Home",path:"/us"},{name:"Vegetarian vs vegan",path:PATH}]))}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(buildFaqJsonLd(faqs))}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(buildItemListJsonLd({name:"Cheapest vegetarian Taco Bell dishes",path:PATH,items:shown.map(i=>({name:i.name,path:`/us/item/${i.slug}`}))}))}}/>
  <Breadcrumbs items={[{label:"Home",href:"/us"},{label:"Vegetarian vs vegan"}]}/>
  <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell vegetarian vs vegan: the difference</h1>
  <p className="mt-2 max-w-3xl text-[#6B6259]"><strong>Vegetarian does not mean vegan at Taco Bell.</strong> The {veg.length} vegetarian dishes on this site contain no meat as listed, but many contain cheese, sour cream or creamy sauces. No dish here is labelled or certified vegan. Among {withAllergens.length} vegetarian dishes with a verified allergen list, {milk.length} list Milk and {egg.length} list Egg.</p>
  <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated?formatDate(updated):"Not verified"}. Page published 25 December 2026. Sources: tacobell.com listings and Taco Bell nutrition table (Nutritionix) via our menu data.</p>
  <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"><h2 className="text-xl font-extrabold">Vegetarian, vegan-style ordering, and the gap between them</h2>
  <p className="mt-3 text-sm leading-relaxed text-[#6B6259]">Vegetarian ordering starts from the <Link href="/us/vegetarian-guide" className="font-semibold text-[#5E2B97] hover:underline">vegetarian guide</Link>. Vegan-style ordering usually means starting vegetarian, then removing cheese, sour cream and creamy sauces — Fresco style does that replacement where offered. The <Link href="/us/vegan-guide" className="font-semibold text-[#5E2B97] hover:underline">vegan guide</Link> explains the limits, and the <Link href="/us/dairy-free" className="font-semibold text-[#5E2B97] hover:underline">dairy-free page</Link> shows why verified no-Milk options are rare.</p>
  <div className="mt-4"><GuideTable headers={["Reference price","Calories","Milk/Egg in verified list"]} showCategory rows={shown.map(i=>({href:`/us/item/${i.slug}`,name:i.name,category:cat(i.category),values:[priceRangeLabel(i),caloriesLabel(i),i.nutritionSourceUrl?([i.allergens.includes("Milk")?"Milk":null,(i.allergens.includes("Eggs")||i.allergens.includes("Egg"))?"Egg":null].filter(Boolean).join(" + ")||"Neither listed"):"Not verified"]}))}/></div>
  <p className="mt-3 text-sm text-[#6B6259]">Table shows the 20 cheapest vegetarian dishes by lowest reference price. “Neither listed” describes the verified allergen list only; it is never a vegan or allergy safety claim.</p></section>
  <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map(f=><div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>)}</div></section>
  <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell, not medical advice, and this site takes no orders.</p>
  <RelatedGuides current={PATH}/><div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy/></div></div>;
}
