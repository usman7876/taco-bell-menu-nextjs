import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "A dated log of every change to this Taco Bell menu guide: new dishes, corrected prices and calories, and new pages, each with its source and date.";
  return pageMetadata({
    title: "Taco Bell Menu Changes — Recent Updates",
    description,
    path: "/us/changes",
    keywords: ["taco bell menu changes", "taco bell menu updates", "taco bell new items"],
  });
}

// This page lists only changes that actually happened, taken from the
// project's own records (lib/data/DATA_NOTES.md, the November extraction
// files, and the site's own pages). No entry is invented: every date,
// price and calorie figure below was recorded in those files on the day
// it happened. If a change cannot be verified, it is not listed.
interface ChangeEntry {
  date: string;
  title: string;
  details: string;
  links?: Array<{ href: string; label: string }>;
  source: string;
}

const CHANGES: ChangeEntry[] = [
  {
    date: "2027-01-02",
    title: "January 2027 menu update applied",
    details:
      "Applied the 1 January 2027 official-menu check: reference prices updated to the single price listed on tacobell.com that day (prices vary by location), 12 new items added (3 Soft Tacos Supreme Combo, Chalupa Supreme Combo, Luxe Cravings Box, Chicken Enchilada Burrito, Quesarito, Ghost Pepper Quesarito, Shredded Beef Nacho Fries, Strawberry Horchata Refresca, Vanilla Spiced Horchata Refresca and Freeze, Three Drink Theory Kit, Veggie Meal for 2), returning items un-flagged, and 21 removed listings flagged as not on the current official menu and kept for reference, including the Discovery and Supreme Luxe Boxes. Fountain-drink calories remain the medium serving unless the item page says otherwise. Nutrition for six new items comes from Taco Bell's Nutritionix table checked 1 January 2027; allergens for new items are not verified yet and are labelled as such.",
    links: [
      { href: "/us/new-items", label: "New items tracker" },
      { href: "/us/discontinued", label: "Discontinued items" },
      { href: "/us/item/luxe-cravings-box", label: "Luxe Cravings Box" },
    ],
    source: "tacobell.com/food category pages and Taco Bell's Nutritionix table, checked 1 January 2027.",
  },
  {
    date: "2026-12-11",
    title: "Editor byline updated to the guide team",
    details:
      "The “Reviewed by” line and the editor box now name the Taco Bell Menu Guide team instead of an individual editor, at the site owner's request. The checking process itself is unchanged: menu data is still checked against Taco Bell's own published sources before prices, calories and allergen notes are published. The About page's structured data was updated to match, from a person to the guide as an organisation.",
    links: [{ href: "/about", label: "About this guide" }],
    source: "Site owner instruction, 11 December 2026.",
  },
  {
    date: "2026-11-27",
    title: "Final audit: FAQs added to seven pages, menu counts explained, one log correction",
    details:
      "Added visible FAQs with matching FAQPage data to the seven content pages that had none: the full menu, Nutrition Center, Deals, Guides hub, Changes log, Compare and Country pages. Added the note to the full-menu page explaining that category counts add up to 164 listings because 12 dishes appear in more than one category, while there are 152 unique dishes, with a visible source link to Taco Bell's official menu. Corrected this log's November-update entry, which had wrongly said the five dishes removed from the official menu were flagged as off-menu — they were left exactly as listed and are not flagged as off-menu on their pages, per the site owner's instruction. The 20 November 2026 dates on the customize guide and the secret-menu sources were left as they are: the 26 November re-check covered prices, calories and whether each dish was listed, but its extraction carries no customization data, so the customization counts and per-item customization lists were not re-checked that day.",
    links: [{ href: "/us/menu", label: "Full menu" }],
    source: "Final audit of the 7-phase competitor brief, 27 November 2026; lib/data/DATA_NOTES.md, “Ingredients, contents and customization”.",
  },
  {
    date: "2026-11-26",
    title: "Verification dates refreshed to the 26 November full-menu re-check",
    details:
      "Every dish on the site is now stamped as verified on 26 November 2026: 145 dishes were matched against the full official menu re-extracted that day (prices confirmed, calories confirmed or within the published range), and 19 dishes were confirmed absent from the official menu that day — 14 already flagged as not on the official menu, plus the 5 dishes removed in the November update. No price, calorie or other figure changed in this pass; only the check date moved, so category pages no longer show 20 November. The 5 removed dishes are stamped 26 November for their confirmed absence but are still not flagged off-menu, per the owner's earlier instruction.",
    links: [{ href: "/us/menu/tacos", label: "Tacos menu" }],
    source: "OFFICIAL_MENU_EXTRACTION_2026-11-26.json and lib/data/DATA_NOTES.md, “Verification dates refreshed to 26 November 2026”.",
  },
  {
    date: "2026-11-26",
    title: "November menu update: 2 new dishes, 2 calorie fills, 5 dishes left on the site",
    details:
      "Re-checked tacobell.com against the 20 November baseline. Added Fritos Flamin' Hot ($0.50, 80 calories, sides) and Naked Chicken Chalupa ($5.99, 430 calories, specialties). Filled calories for the Steak Double Dipping Burritos (600) and Slow-Roasted Chicken Double Dipping Burritos (610), as now published on tacobell.com. Five dishes were removed from the official menu — Mountain Dew Baja Midnight, Baja Midnight dirty soda, MTN DEW Zero, Nachos BellGrande and Cantina Chicken Bowl — but were left on this site exactly as listed and are not flagged as off-menu on their pages, per the site owner's instruction to apply only the new dishes and calories. Their absence from the official menu was confirmed on 26 November 2026. No other price or calorie changed in this re-check.",
    links: [
      { href: "/us/item/fritos-flamin-hot", label: "Fritos Flamin' Hot" },
      { href: "/us/item/naked-chicken-chalupa", label: "Naked Chicken Chalupa" },
    ],
    source: "OFFICIAL_MENU_EXTRACTION_2026-11-26.json and lib/data/DATA_NOTES.md, “26 Nov 2026 menu update”.",
  },
  {
    date: "2026-11-26",
    title: "Nutrition and allergens filled from Taco Bell's Nutritionix table",
    details:
      "Full nutrition and per-item allergens were filled for 98 of the 152 unique dishes (110 of 164 entries) from Taco Bell's own Nutritionix table, linked from tacobell.com/nutrition/info and tacobell.com/nutrition/allergen-info. Combos and party packs were not filled: Nutritionix publishes no data for them. The 26 filled dishes that contain none of the 11 listed allergens say so on their pages instead of “Not verified”.",
    links: [{ href: "/us/nutrition/allergens", label: "Allergen guide" }],
    source: "NUTRITIONIX_EXTRACTION_2026-11-26.json and lib/data/DATA_NOTES.md, “Nutrition and allergens” section.",
  },
  {
    date: "2026-11-26",
    title: "Phase 1 fixes: wording, counts, titles and a data-quality check",
    details:
      "Corrected the Aquafina description, which had called it the only zero-calorie drink — it now says one of the zero-calorie drinks. Split the homepage “Nutrition at a glance” block into lowest-calorie foods and lowest-calorie drinks. Added the note explaining that category counts add up to 164 listings because 12 dishes appear in more than one category, while there are 152 unique dishes. Cleaned 14 dish titles that carried redundant suffixes (for example “Black Bean Grilled Cheese Burrito – Black Beans” became “Black Bean Grilled Cheese Burrito”); page addresses did not change. Added a data-quality script (scripts/data-quality-check.mjs) that checks the menu data for errors.",
    source: "Project records, 26 November 2026; data-quality script in scripts/data-quality-check.mjs.",
  },
  {
    date: "2026-11-26",
    title: "Footer fix: sticky header no longer covers the footer",
    details:
      "Fixed the layout so the sticky header at the top of the page stops where the footer begins: at maximum scroll the header no longer overlaps the footer's top row.",
    source: "app/layout.tsx, 26 November 2026.",
  },
  {
    date: "2026-11-26",
    title: "Delivery page added, fixing the broken link from the Hours page",
    details:
      "Added the delivery guide, which explains how to order through the Taco Bell app and through delivery partners (DoorDash, Uber Eats, Postmates and Grubhub), and that fees and minimums vary by location. The Hours page had linked to this page before it existed, so the link returned a “page not found” error; it now works.",
    links: [
      { href: "/us/delivery", label: "Delivery guide" },
      { href: "/us/hours", label: "Hours page" },
    ],
    source: "app/us/delivery/page.tsx, 26 November 2026.",
  },
  {
    date: "2026-11-26",
    title: "Phase 2: answer-first tables on all 16 category pages",
    details:
      "Every category page now opens with a short table answering the most common questions about that category — price range, calorie range and the cheapest or lowest-calorie dish — computed from the site's own data. The homepage also gained a “menu at a glance” block with the whole-menu price range, cheapest and most expensive dishes, and the last verified date.",
    source: "components/CategoryAnswerTable.tsx and app/us/page.tsx, 26 November 2026.",
  },
  {
    date: "2026-11-26",
    title: "Phase 3: editorial blocks on the top 20 dishes, “Best of” section, money-saving tips",
    details:
      "Added short editorial notes to the 20 most-visited dish pages, a “Best of” section on the guides hub (best for groups, best vegetarian, best breakfast), and money-saving tips on the deals page — all written from the site's own verified data, with no invented claims.",
    links: [{ href: "/us/guides", label: "Guides hub" }],
    source: "components/EditorialBlock.tsx and components/BestOfSection.tsx, 26 November 2026.",
  },
  {
    date: "2026-11-26",
    title: "Phase 4: homepage FAQ rewritten, Vegan guide and Secret Menu added, allergen tables",
    details:
      "Replaced the homepage's 5 generic questions with 10 real visitor questions, answered only from verified figures. Added the Vegan guide (Taco Bell certifies no dish as vegan, so the page is customization guidance, not vegan claims) and the Secret Menu page (there is no official secret menu — the page lists customization combinations built from real items). Added a per-item allergen table to dish pages. The count of dishes with verified allergens was also corrected from 98 to 72 unique dishes — 72 dishes contain at least one listed allergen; the rest of the filled dishes contain none and say so.",
    links: [
      { href: "/us/vegan-guide", label: "Vegan guide" },
      { href: "/us/secret-menu", label: "Secret menu" },
      { href: "/us/nutrition/allergens", label: "Allergen guide" },
    ],
    source: "app/us/page.tsx, app/us/vegan-guide, app/us/secret-menu and app/us/item/[slug]/page.tsx, 26 November 2026.",
  },
  {
    date: "2026-11-26",
    title: "Phase 5: editor box, trust pages filled, source links on category pages",
    details:
      "Added the editor box (a “Reviewed by” line) to the homepage, category pages and dish pages. Filled the About, Contact, Privacy, Terms, Disclaimer, Editorial Policy and Data Accuracy pages with real details about this site instead of placeholder text. Added source links to category pages so visitors can check the figures against Taco Bell's own pages.",
    source: "components/AuthorBox.tsx and the trust pages under app/, 26 November 2026.",
  },
  {
    date: "2026-11-26",
    title: "Phase 6: unique titles and descriptions, descriptive photo text, MenuItem data, single search box",
    details:
      "Gave every page a unique title and meta description, rewrote photo descriptions to describe each dish type, added breadcrumb navigation to the trust pages, added MenuItem structured data to dish pages that have both a verified price and a verified calorie figure, removed the duplicate search box from the homepage hero (search still works from the header), and made the homepage sections show different dishes instead of repeating the same cards.",
    source: "lib/seo.ts, components/Header.tsx and app/us/page.tsx, 26 November 2026.",
  },
  {
    date: "2026-11-26",
    title: "Phase 7: meal builder, new menu filters, this changes log",
    details:
      "Added the meal builder, which shows main + side + drink combinations that fit a budget you type in. Added two filters to the menu pages: an “under $X” amount box and a “new items” filter. Added this changes log so every future change is recorded here with its date and source.",
    links: [
      { href: "/us/meal-builder", label: "Meal builder" },
      { href: "/us/menu", label: "Full menu" },
    ],
    source: "app/us/meal-builder, components/MenuBrowser.tsx and this page, 26 November 2026.",
  },
  {
    date: "2026-11-20",
    title: "First extraction: menu data checked against tacobell.com",
    details:
      "The site's menu data was first checked dish by dish against the official Taco Bell menu on tacobell.com/food (154 official items). 51 official dishes were added, 13 dishes not on the official menu were kept and flagged as such, and 17 official listings were left out because they are sauce packets and add-ons, not dishes. The extraction files are kept in the project.",
    source: "OFFICIAL_MENU_EXTRACTION_2026-11-20.json and lib/data/DATA_NOTES.md, “Official-menu reconciliation”.",
  },
];

export default function ChangesPage() {
  const faqs = [
    {
      question: "What does this changes log list?",
      answer:
        "Only changes that actually happened, taken from this project's own records — the official menu extractions of 20 and 26 November 2026 and the data notes. Every entry gives its date and its source. If a change cannot be verified, it is not listed.",
    },
    {
      question: "Why are dishes that left the official menu still listed on this site?",
      answer:
        "Five dishes were removed from Taco Bell's official menu on 26 November 2026 — Mountain Dew Baja Midnight, Baja Midnight dirty soda, MTN DEW Zero, Nachos BellGrande and Cantina Chicken Bowl — but the site owner chose to apply only the new dishes and calories from that re-check, so those five were left exactly as listed and are not flagged as off-menu on their pages.",
    },
    {
      question: "How often is the menu re-checked?",
      answer:
        "The whole menu is re-checked against Taco Bell's own published sources on the 1st of each month, starting 1 December 2026, and whenever Taco Bell updates its menu in between. Each re-check is recorded here with its date and source.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/us" },
              { name: "Changes", path: "/us/changes" },
            ]),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Changes" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell menu changes: what changed, and when</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        A dated log of every change to this site — new dishes, corrected prices and calories, and
        new pages. Every entry below comes from the project&apos;s own records, with its source
        noted. Nothing here is guessed: if a change cannot be verified, it is not listed.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Last updated: {formatDate("2026-12-11")}
      </p>

      <ol className="mt-8 space-y-6">
        {CHANGES.map((entry) => (
          <li key={`${entry.date}-${entry.title}`} className="rounded-md border border-[#E7DED2] bg-white p-5">
            <p className="text-sm font-bold text-[#5E2B97]">
              <time dateTime={entry.date}>{formatDate(entry.date)}</time>
            </p>
            <h2 className="mt-1 text-lg font-bold">{entry.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6B6259]">{entry.details}</p>
            {entry.links ? (
              <p className="mt-3 text-sm">
                {entry.links.map((link, i) => (
                  <span key={link.href}>
                    {i > 0 ? " · " : null}
                    <Link href={link.href} className="font-semibold text-[#5E2B97] hover:underline">
                      {link.label}
                    </Link>
                  </span>
                ))}
              </p>
            ) : null}
            <p className="mt-3 text-xs text-[#6B6259]">Source: {entry.source}</p>
          </li>
        ))}
      </ol>

      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">
        Prices on this site are reference ranges and vary by location. This site is an
        independent reference guide, not affiliated with Taco Bell.
      </p>

      <section aria-labelledby="faq-heading" className="mt-12">
        <h2 id="faq-heading" className="text-2xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-4 space-y-4">
          {faqs.map((f) => (
            <div key={f.question}>
              <h3 className="text-lg font-bold">{f.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedGuides current="/us/changes" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <p className="text-sm text-[#6B6259]">
          Sources: this site&apos;s own change records and the official menu extractions of 20 and 26 November 2026.
        </p>
        <div className="mt-3">
          <ReviewedBy />
        </div>
      </div>
    </div>
  );
}
