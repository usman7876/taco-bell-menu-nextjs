import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS, type MenuItem } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { formatDate, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";
const PATH="/us/meals-under-800-calories";
export async function generateMetadata():Promise<Metadata>{return pageMetadata({title:"Taco Bell Meals Under 800 Calories, Math Shown",description:"Main plus side plus drink combinations that stay under 800 verified calories at Taco Bell, with reference prices, exact totals and arithmetic shown.",path:PATH,keywords:["Taco Bell meal under 800 calories","800 calorie Taco Bell meal","Taco Bell meals calories"]});}
const mid=(i:MenuItem)=>(i.priceMin!=null&&i.priceMax!=null?(i.priceMin+i.priceMax)/2:null);
export default function Page(){
 const mains=UNIQUE_MENU_ITEMS.filter(i=>["tacos","burritos","specialties","chalupas","bowls","breakfast","quesadillas","crunchwraps"].includes(i.category)&&i.calories!=null&&mid(i)!=null);
 const sides=UNIQUE_MENU_ITEMS.filter(i=>i.category==="sides"&&i.calories!=null&&mid(i)!=null);
 const drinks=UNIQUE_MENU_ITEMS.filter(i=>i.category==="drinks"&&i.calories!=null&&mid(i)!=null);
 type Meal={main:MenuItem;side:MenuItem;drink:MenuItem;cal:number;price:number};
 const meals:Meal[]=[];
 for(const main of mains)for(const side of sides)for(const drink of drinks){const cal=main.calories!+side.calories!+drink.calories!;if(cal>500&&cal<=800)meals.push({main,side,drink,cal,price:mid(main)!+mid(side)!+mid(drink)!});}
 meals.sort((a,b)=>a.price-b.price);
 const shown:Meal[]=[];const used=new Set<string>();
 for(const m of meals){if(!used.has(m.main.slug)){shown.push(m);used.add(m.main.slug);}if(shown.length>=12)break;}
 const updated=latestVerified(UNIQUE_MENU_ITEMS);
 const faqs=[
  {question:"Can you eat a full Taco Bell meal for under 800 calories?",answer:shown[0]?`Yes. One example is ${shown[0].main.name} + ${shown[0].side.name} + ${shown[0].drink.name} = ${shown[0].cal} calories, about $${shown[0].price.toFixed(2)} at reference-price midpoints. We found ${meals.length} combinations between 501 and 800 calories.`:"No combination currently fits from verified figures."},
  {question:"Why does this page start above 500 calories?",answer:"Meals at or under 500 calories have their own page, so this page covers the next band up: fuller meals that still stay at or under 800. That keeps the two pages answering different intents instead of repeating each other."},
  {question:"How are totals worked out?",answer:"Only single verified calorie figures are added: one main, one side and one drink. Prices use the midpoint of each reference range before tax, so your local total will differ."},
  {question:"Are combos and Luxe Boxes included?",answer:"No. Combos publish calorie ranges because sides and drinks vary, so they cannot be added honestly to one exact total here."},
  {question:"Is 800 calories a healthy meal?",answer:"This page is arithmetic, not nutrition advice. Check protein, sodium and allergens on each item page and decide against your own needs."}];
 return <div>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(buildBreadcrumbJsonLd([{name:"Home",path:"/us"},{name:"Meals under 800 calories",path:PATH}]))}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(buildFaqJsonLd(faqs))}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(buildItemListJsonLd({name:"Taco Bell meals between 501 and 800 calories",path:PATH,items:shown.map(m=>({name:`${m.main.name} + ${m.side.name} + ${m.drink.name}`,path:`/us/item/${m.main.slug}`}))}))}}/>
  <Breadcrumbs items={[{label:"Home",href:"/us"},{label:"Meals under 800 calories"}]}/>
  <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell meals under 800 calories</h1>
  <p className="mt-2 max-w-3xl text-[#6B6259]">For a fuller meal than the <Link href="/us/meals-under-500-calories" className="font-semibold text-[#5E2B97] hover:underline">under-500 page</Link>, <strong>{meals.length} main + side + drink combinations</strong> land between 501 and 800 verified calories. Below are the 12 cheapest, one per main, with arithmetic shown.</p>
  <p className="mt-2 text-sm text-[#6B6259]">Menu data last verified: {updated?formatDate(updated):"Not verified"}. Page published 25 December 2026. Sources: tacobell.com listings and Taco Bell nutrition table (Nutritionix) via our menu data.</p>
  <section className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"><h2 className="text-xl font-extrabold">12 cheapest meals from 501 to 800 calories</h2>
  <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Meals under 800 calories table"><table className="w-full min-w-[640px] border-collapse text-sm"><caption className="sr-only">Meals from 501 to 800 calories</caption><thead><tr className="border-b border-[#E7DED2] text-left text-[#6B6259]"><th scope="col" className="py-2.5 pr-3 font-semibold">#</th><th scope="col" className="py-2.5 pr-3 font-semibold">Meal (main + side + drink)</th><th scope="col" className="py-2.5 pr-3 text-right font-semibold">Calories</th><th scope="col" className="py-2.5 pr-3 text-right font-semibold">Est. price</th></tr></thead>
  <tbody>{shown.map((m,idx)=><tr key={`${m.main.slug}-${m.side.slug}-${m.drink.slug}`} className="border-b border-[#E7DED2] last:border-0"><td className="py-2.5 pr-3 font-bold">{idx+1}</td><td className="py-2.5 pr-3"><Link href={`/us/item/${m.main.slug}`} className="font-semibold text-[#5E2B97] hover:underline">{m.main.name}</Link> ({m.main.calories}) + <Link href={`/us/item/${m.side.slug}`} className="font-semibold text-[#5E2B97] hover:underline">{m.side.name}</Link> ({m.side.calories}) + <Link href={`/us/item/${m.drink.slug}`} className="font-semibold text-[#5E2B97] hover:underline">{m.drink.name}</Link> ({m.drink.calories})</td><td className="py-2.5 pr-3 text-right font-semibold">{m.cal} cal</td><td className="py-2.5 pr-3 text-right font-semibold">${m.price.toFixed(2)}</td></tr>)}</tbody></table></div>
  <p className="mt-3 text-sm text-[#6B6259]">Estimated price uses reference-range midpoints before tax. Build to a dollar budget with the <Link href="/us/meal-builder" className="font-semibold text-[#5E2B97] hover:underline">meal builder</Link>, or compare protein density in <Link href="/us/high-protein-low-calorie" className="font-semibold text-[#5E2B97] hover:underline">high-protein, low-calorie dishes</Link>.</p></section>
  <section className="mt-12"><h2 className="text-2xl font-extrabold">Frequently asked questions</h2><div className="mt-4 space-y-4">{faqs.map(f=><div key={f.question}><h3 className="text-lg font-bold">{f.question}</h3><p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p></div>)}</div></section>
  <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">Independent reference guide — not affiliated with Taco Bell, not medical advice, and this site takes no orders.</p>
  <RelatedGuides current={PATH}/><div className="mt-8 border-t border-[#E7DED2] pt-4"><ReviewedBy/></div></div>;
}
