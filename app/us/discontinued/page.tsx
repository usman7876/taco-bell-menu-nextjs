import { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import GuideTable from "@/components/GuideTable";
import { formatDate, latestVerified, priceRangeLabel, caloriesLabel } from "@/lib/format";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import RelatedGuides from "@/components/RelatedGuides";

/**
 * Discontinued items — evidence from the site's own checks of the official
 * Taco Bell menu, not from rumour lists or third-party sites.
 *
 * Sources (all official, tacobell.com):
 * - 20 Nov 2026 extraction: OFFICIAL_MENU_EXTRACTION_2026-11-20.json (154 items)
 * - 26 Nov 2026 extraction: OFFICIAL_MENU_EXTRACTION_2026-11-26.json (151 items)
 * - 1 Dec 2026 check: MONTHLY_CHECK_2026-12-01.md + OFFICIAL_MENU_EXTRACTION_2026-12-01.json
 *   (224 listings read from the visible category pages, 150 unique names)
 *
 * "Last seen" = the item was listed in that check. "First absent" = the first
 * check in which it was not listed. Taco Bell did not publish an announcement
 * for any of these, so the page never claims one — it reports what the menu
 * showed on each date. Prices and calories below come from this site's
 * verified data (lib/data/menu.ts), which matched the extraction values
 * where both were recorded.
 */
export const metadata: Metadata = pageMetadata({
  title: "Taco Bell Discontinued Items 2027 — What Left the Menu",
  description:
    "22 dishes left the Taco Bell menu in our Nov 2026–Jan 2027 checks of tacobell.com, incl. the Discovery Luxe Box. Dates and details, no rumours.",
  path: "/us/discontinued",
  keywords: [
    "taco bell discontinued items",
    "taco bell discontinued",
    "taco bell removed items",
    "taco bell menu changes",
    "double dipping burritos discontinued",
  ],
});

const LAST_CHECK = "2027-01-01";
const NEXT_CHECK = "2027-02-01";

function menuItem(slug: string) {
  const item = UNIQUE_MENU_ITEMS.find((d) => d.slug === slug);
  if (!item) throw new Error(`Menu item not found: ${slug}`);
  return item;
}

/** Items seen in one check and gone in the next. Dates are the check dates. */
const REMOVED_BETWEEN_CHECKS = [
  {
    slug: "steak-double-dipping-burritos",
    lastSeen: "2026-11-26",
    firstAbsent: "2026-12-01",
    note: "Listed on 20 and 26 Nov 2026; absent from every category page on 1 Dec 2026.",
  },
  {
    slug: "slow-roasted-chicken-double-dipping-burritos",
    lastSeen: "2026-11-26",
    firstAbsent: "2026-12-01",
    note: "Listed on 20 and 26 Nov 2026; absent from every category page on 1 Dec 2026.",
  },
  {
    slug: "two-chicken-chalupas-supreme-combo",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "three-crunchy-tacos-combo",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "three-doritos-locos-tacos-combo",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "3-doritos-locos-tacos-supreme-combo",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "brisk-mango-fiesta",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "chicken-quesadilla-combo",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "chili",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "chili-cheese-burrito",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "discovery-luxe-box",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "flamin-hot-grilled-cheese-burrito",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "value-flamin-hot-mini-taco-salad",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "fritos-flamin-hot",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "naked-chicken-chalupa",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "pineapple-dragonfruit-dream-refresca",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "pineapple-dragonfruit-dream-refresca-freeze",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "pineapple-freeze",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "sriracha-chicken-crunchadilla",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "steak-and-jalapeno-nacho-fries",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "strawberry-dream-refresca",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
  {
    slug: "supreme-luxe-box",
    lastSeen: "2026-12-01",
    firstAbsent: "2027-01-01",
    note: "Listed on 1 December 2026; absent from every category page on 1 January 2027.",
  },
] as const;

/**
 * Dishes kept on this site for reference that were NOT listed on the official
 * menu in any of the three checks (20 Nov, 26 Nov, 1 Dec 2026). We cannot say
 * when they left — only that they were not listed during our check window.
 * One entry per unique dish (the Cheesy Double Beef Burrito also appears as a
 * value-menu cross-listing on this site; it is one dish).
 */
const NOT_LISTED_IN_ANY_CHECK = [
    "cantina-chicken-quesadilla",
  "crispy-chicken-crunchwrap",
  "crunchwrap-dipper",
  "cheesy-street-chalupas-steak",
  "cheesy-street-chalupas-chicken",
  "power-menu-bowl-chicken",
  "caramel-apple-empanada",
  "milk-bar-birthday-cake-empanada",
  "mtn-dew-baja-midnight-zero-sugar",
  "aquafina-bottled-water",
  "build-your-own-luxe-box",
] as const;

const faqs = [
  {
    question: "Did Taco Bell announce that these items were discontinued?",
    answer:
      "No — not that we could verify. Taco Bell published no discontinuation announcement for any item on this page that we found. This page reports what the official menu showed on our check dates, not an announcement. Limited-time items rotate on and off the menu, and some do come back.",
  },
  {
    question: "Are the Double Dipping Burritos gone for good?",
    answer:
      "We cannot say. They were on the official menu on 26 November 2026 and gone on 1 December 2026, and still absent on 1 January 2027. They were a limited-time item, and limited-time items sometimes return.",
  },
  {
    question: "Is the Discovery Luxe Box discontinued?",
    answer:
      "It was listed on the official menu on 1 December 2026 and absent on 1 January 2027, along with the Supreme Luxe Box. No discontinuation announcement could be verified. The Luxe Cravings Box and Build Your Own Luxe Cravings Box are the boxes listed instead. Baja Midnight and MTN DEW Zero, absent in November and December checks, were back on the menu on 1 January 2027.",
  },
  {
    question: "Can I still order these at a restaurant?",
    answer:
      "Possibly. Some locations keep serving an item after it leaves the national online menu, while supplies last. We cannot verify local availability from here — ask at the counter. If a location still has it, the price may differ from the last listed price shown here.",
  },
  {
    question: "How often do you check the menu?",
    answer:
      "Once a month, on the 1st. The last check was 1 January 2027 and the next is 1 February 2027. Every change we find is logged on the changes page, with the check date and the source.",
  },
];

export default function DiscontinuedPage() {
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "US Menu", href: "/us" },
          { label: "Discontinued Items", href: "/us/discontinued" },
        ]}
      />
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#2B2118] sm:text-4xl">
        Taco Bell Discontinued Items
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-[#4A423A]">
        These are the dishes that left the Taco Bell menu — according to our own checks of the official
        menu at tacobell.com, not according to rumour lists. We checked the menu on{" "}
        <strong>20 November 2026, 26 November 2026, 1 December 2026 and 1 January 2027</strong>. An item is on this page
        only if it was listed in one check and missing from a later one, or missing from every check.
      </p>
      <p className="mt-4 leading-relaxed text-[#4A423A]">
        Two things this page does not do. First, it does not claim Taco Bell announced any of these as
        discontinued — no announcement could be verified for any of them. Second, it does not list items
        from other websites&apos; &ldquo;discontinued&rdquo; round-ups. If we did not see it ourselves on
        tacobell.com, it is not here.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-[#2B2118]">Removed between our checks</h2>
      <p className="mt-3 leading-relaxed text-[#4A423A]">
        Twenty-two items were listed on the official menu in one of our checks and gone in a later one, including 20 that left between 1 December 2026 and 1 January 2027. The table
        shows the last date we saw each one listed, the first date it was missing, and the last price and
        calories we verified for it.
      </p>
      <div className="mt-4">
        <GuideTable
          headers={["Last seen", "First absent", "Last price", "Calories"]}
          showCategory={false}
          rows={REMOVED_BETWEEN_CHECKS.map((entry) => {
            const item = menuItem(entry.slug);
            return {
              href: `/us/item/${item.slug}`,
              name: item.name,
              category: item.category,
              values: [
                formatDate(entry.lastSeen),
                formatDate(entry.firstAbsent),
                priceRangeLabel(item),
                caloriesLabel(item),
              ],
            };
          })}
        />
      </div>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-[#4A423A]">
        {REMOVED_BETWEEN_CHECKS.map((entry) => {
          const item = menuItem(entry.slug);
          return (
            <li key={entry.slug}>
              <strong>{item.name}:</strong> {entry.note}
            </li>
          );
        })}
      </ul>

      <h2 className="mt-10 text-2xl font-bold text-[#2B2118]">
        Not on the menu in any of our checks
      </h2>
      <p className="mt-3 leading-relaxed text-[#4A423A]">
        These dishes are still listed on this site for reference, but they were not on the official menu
        in any of our checks — 20 November, 26 November, 1 December 2026 or 1 January 2027. We do not know when
        they left the menu, only that they were not listed during our check window, so we will not give a
        removal date for them. Their pages keep the last price and calories we recorded. One caution on
        those figures: for some of these dishes the price or calories come from secondary sources in our
        data file rather than from tacobell.com — what is verified three times over is their absence from
        the official menu, not the figure itself.
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-[#4A423A]">
        {NOT_LISTED_IN_ANY_CHECK.map((slug) => {
          const item = menuItem(slug);
          return (
            <li key={slug}>
              <Link href={`/us/item/${item.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                {item.name}
              </Link>{" "}
              — {priceRangeLabel(item)}, {caloriesLabel(item).toLowerCase()}
            </li>
          );
        })}
      </ul>

      <h2 className="mt-10 text-2xl font-bold text-[#2B2118]">One item we deliberately left out</h2>
      <p className="mt-3 leading-relaxed text-[#4A423A]">
        The <strong>Build Your Own Luxe Box</strong> was absent from the 1 December check, but it only
        ever appeared in the member-exclusive category, which is not one of the 16 public category pages
        that check could read. Its absence proves nothing about whether it is still sold, so it is not
        listed as removed here.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-[#2B2118]">What to order instead</h2>
      <p className="mt-3 leading-relaxed text-[#4A423A]">
        For the burritos, the closest current options are the other burritos on the{" "}
        <Link href="/us/menu/burritos" className="font-semibold text-[#5E2B97] hover:underline">
          burritos menu
        </Link>
        . For the drinks, the replacements were still listed on 1 December 2026: MTN DEW Baja Blast and
        Baja Blast Zero Sugar instead of Baja Midnight, and Pepsi Zero Sugar or Diet Pepsi instead of MTN
        DEW Zero. See the full{" "}
        <Link href="/us/menu/drinks" className="font-semibold text-[#5E2B97] hover:underline">
          drinks menu
        </Link>
        .
      </p>

      <h2 className="mt-10 text-2xl font-bold text-[#2B2118]">How we check</h2>
      <p className="mt-3 leading-relaxed text-[#4A423A]">
        Once a month, on the 1st, we read every category page of the official menu at tacobell.com and
        compare it with the previous check. The last check was {formatDate(LAST_CHECK)}; the next is{" "}
        {formatDate(NEXT_CHECK)}. Every change is logged on the{" "}
        <Link href="/us/changes" className="font-semibold text-[#5E2B97] hover:underline">
          changes page
        </Link>
        , what appeared in the same checks is on the{" "}
        <Link href="/us/new-items" className="font-semibold text-[#5E2B97] hover:underline">
          new items tracker
        </Link>
        , and the full{" "}
        <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">
          US menu
        </Link>{" "}
        shows what is listed now.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-[#2B2118]">Questions</h2>
      <div className="mt-4 space-y-6">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3 className="text-lg font-bold text-[#2B2118]">{faq.question}</h3>
            <p className="mt-1 leading-relaxed text-[#4A423A]">{faq.answer}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-sm text-[#6B6259]">
        Sources: tacobell.com menu pages, checked 20 November 2026, 26 November 2026 and 1 December
        2026; prices and calories from this site&apos;s verified data. Last checked:{" "}
        {formatDate(LAST_CHECK)}. Data last verified: {formatDate(updated)}.
      </p>
      <ReviewedBy />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.tacobellmenuguide.com/" },
              { "@type": "ListItem", position: 2, name: "US Menu", item: "https://www.tacobellmenuguide.com/us" },
              { "@type": "ListItem", position: 3, name: "Discontinued Items", item: "https://www.tacobellmenuguide.com/us/discontinued" },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
      <RelatedGuides current="/us/discontinued" />

    </main>
  );
}
