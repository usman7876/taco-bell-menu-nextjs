import Link from "next/link";
import { CATEGORIES } from "@/lib/data/menu";
import { UK_CATEGORIES } from "@/lib/data/menu-uk";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#E7DED2] bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold text-[#5E2B97]">Taco Bell Menu Guide</p>
          <p className="mt-2 text-sm text-[#6B6259]">
            An independent reference guide to the Taco Bell menu in the United States and the
            United Kingdom — reference prices, calories, nutrition, allergens and vegetarian
            options. Not affiliated with Taco Bell Corp. or Yum! Brands. Prices vary by location;
            always check in store.
          </p>
          <p className="mt-3 text-sm text-[#6B6259]">
            <Link href="/uk" className="font-semibold text-[#5E2B97] hover:underline">UK menu →</Link>
            {" · "}
            <Link href="/uk/menu" className="font-semibold text-[#5E2B97] hover:underline">Full UK menu →</Link>
          </p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#6B6259]">Browse</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/us/menu" className="hover:text-[#5E2B97] hover:underline">Full Menu</Link></li>
            <li><Link href="/us/deals" className="hover:text-[#5E2B97] hover:underline">Deals &amp; Value</Link></li>
            <li><Link href="/us/best-value" className="hover:text-[#5E2B97] hover:underline">Best Value</Link></li>
            <li><Link href="/us/lowest-calorie" className="hover:text-[#5E2B97] hover:underline">Lowest Calorie</Link></li>
            <li><Link href="/us/highest-protein" className="hover:text-[#5E2B97] hover:underline">Highest Protein</Link></li>
            <li><Link href="/us/nutrition" className="hover:text-[#5E2B97] hover:underline">Nutrition Center</Link></li>
            <li><Link href="/us/sauces" className="hover:text-[#5E2B97] hover:underline">Sauces</Link></li>
            <li><Link href="/us/catering" className="hover:text-[#5E2B97] hover:underline">Catering &amp; Party Packs</Link></li>
            <li><Link href="/us/rewards" className="hover:text-[#5E2B97] hover:underline">Rewards Explained</Link></li>
            <li><Link href="/us/gift-cards" className="hover:text-[#5E2B97] hover:underline">Gift Cards Explained</Link></li>
            <li><Link href="/us/allergen-finder" className="hover:text-[#5E2B97] hover:underline">Allergen Finder</Link></li>
            <li><Link href="/us/meal-builder" className="hover:text-[#5E2B97] hover:underline">Meal Builder</Link></li>
            <li><Link href="/us/changes" className="hover:text-[#5E2B97] hover:underline">What Changed</Link></li>
            <li><Link href="/us/country" className="hover:text-[#5E2B97] hover:underline">Country Selection</Link></li>
            <li><Link href="/uk" className="hover:text-[#5E2B97] hover:underline">UK Menu</Link></li>
            <li><Link href="/uk/menu" className="hover:text-[#5E2B97] hover:underline">Full UK Menu</Link></li>
            <li><Link href="/uk/vegan-guide" className="hover:text-[#5E2B97] hover:underline">UK Vegan Guide</Link></li>
            <li><Link href="/uk/prices-explained" className="hover:text-[#5E2B97] hover:underline">UK Prices Explained</Link></li>
            {UK_CATEGORIES.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link href={`/uk/menu/${c.slug}`} className="hover:text-[#5E2B97] hover:underline">UK: {c.name}</Link>
              </li>
            ))}
            <li><Link href="/uk/menu" className="font-semibold text-[#5E2B97] hover:underline">All {UK_CATEGORIES.length} UK categories →</Link></li>
            {CATEGORIES.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link href={`/us/menu/${c.slug}`} className="hover:text-[#5E2B97] hover:underline">{c.name}</Link>
              </li>
            ))}
            <li><Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">All {CATEGORIES.length} categories →</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#6B6259]">About &amp; Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-[#5E2B97] hover:underline">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-[#5E2B97] hover:underline">Contact Us</Link></li>
            <li><Link href="/privacy" className="hover:text-[#5E2B97] hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-[#5E2B97] hover:underline">Terms &amp; Conditions</Link></li>
            <li><Link href="/disclaimer" className="hover:text-[#5E2B97] hover:underline">Disclaimer</Link></li>
            <li><Link href="/editorial-policy" className="hover:text-[#5E2B97] hover:underline">Editorial Policy</Link></li>
            <li><Link href="/data-accuracy" className="hover:text-[#5E2B97] hover:underline">Data Accuracy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#E7DED2] py-4 text-center text-xs text-[#6B6259]">
        © {new Date().getFullYear()} Taco Bell Menu Guide. Independent reference site — not affiliated with Taco Bell.
        Taco Bell is a trademark of Taco Bell Corp.
      </div>
    </footer>
  );
}
