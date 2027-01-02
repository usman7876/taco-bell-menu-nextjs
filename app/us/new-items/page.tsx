import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, priceRangeLabel, caloriesLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "New Taco Bell items from our dated checks of the official menu: 12 new items appeared in the 1 January 2027 check, incl. the Quesarito and Luxe Cravings Box.";
  return pageMetadata({
    title: "New Taco Bell Items 2027 — Dates Checked, No Rumors",
    description,
    path: "/us/new-items",
    keywords: [
      "taco bell new items",
      "taco bell new menu items",
      "taco bell limited time items",
      "taco bell latest items",
      "naked chicken chalupa",
      "fritos flamin hot taco bell",
    ],
  });
}

/**
 * New-items tracker — evidence from the site's own checks of the official
 * Taco Bell menu, nothing else:
 * - 20 Nov 2026 extraction: OFFICIAL_MENU_EXTRACTION_2026-11-20.json (154 items)
 * - 26 Nov 2026 extraction: OFFICIAL_MENU_EXTRACTION_2026-11-26.json (151 items)
 * - 1 Dec 2026 check: MONTHLY_CHECK_2026-12-01.md +
 *   OFFICIAL_MENU_EXTRACTION_2026-12-01.json (224 listings, 150 unique names)
 *
 * "Appeared" = listed in a check and not in the previous one. Taco Bell
 * announcements are not used as evidence here, and no launch date is
 * claimed — only the window between two checks. Prices and calories come
 * from the site's verified menu data (lib/data/menu.ts).
 */

const CHECKS = [
  { date: "2026-11-20", label: "20 November 2026", detail: "154 items in the official menu data" },
  { date: "2026-11-26", label: "26 November 2026", detail: "151 items in the official menu data" },
  { date: "2026-12-01", label: "1 December 2026", detail: "224 listings across the 16 category pages, 150 unique names" },
  { date: "2027-01-01", label: "1 January 2027", detail: "228 listings across the 16 category pages, 148 unique names" },
];
const NEXT_CHECK = "2027-02-01";

function menuItem(slug: string) {
  const item = UNIQUE_MENU_ITEMS.find((d) => d.slug === slug);
  if (!item) throw new Error(`Menu item not found: ${slug}`);
  return item;
}

/** Listed on 26 Nov 2026, not listed on 20 Nov 2026. */
const APPEARED_NOV = [
  {
    slug: "fritos-flamin-hot",
    note: "A bag of Fritos Flamin' Hot as a side. It was not in the 20 November extraction and was listed on 26 November; it was still listed on 1 December; absent again on 1 January 2027.",
  },
  {
    slug: "naked-chicken-chalupa",
    note: "A chalupa shell made from crispy chicken instead of flatbread. Not listed on 20 November, listed on 26 November, and still listed on 1 December; absent again on 1 January 2027. Whether it is permanent or limited-time is not stated in the menu data this site holds.",
  },
];

/** Listed on 1 Jan 2027, not listed on 1 Dec 2026 (and not previously on this site). */
const APPEARED_JAN = [
  { slug: "three-soft-tacos-supreme-combo", note: "Three Soft Tacos Supreme as a combo. First seen in the 1 January 2027 check." },
  { slug: "chalupa-supreme-combo", note: "A Chalupa Supreme combo. First seen in the 1 January 2027 check." },
  { slug: "luxe-cravings-box", note: "The current Luxe box, first seen in the 1 January 2027 check, in which the Discovery and Supreme Luxe Boxes were no longer listed." },
  { slug: "chicken-enchilada-burrito", note: "A $3.00 chicken burrito, also on the Luxe Value Menu. First seen in the 1 January 2027 check." },
  { slug: "quesarito", note: "The returning Quesarito. First seen in the 1 January 2027 check." },
  { slug: "ghost-pepper-quesarito", note: "A ghost-pepper Quesarito variant. First seen in the 1 January 2027 check." },
  { slug: "shredded-beef-nacho-fries", note: "Nacho Fries topped with shredded beef. First seen in the 1 January 2027 check." },
  { slug: "strawberry-horchata-refresca", note: "A strawberry horchata Refresca. First seen in the 1 January 2027 check." },
  { slug: "vanilla-spiced-horchata-refresca", note: "A vanilla-spiced horchata Refresca. First seen in the 1 January 2027 check." },
  { slug: "vanilla-spiced-horchata-freeze", note: "A frozen vanilla-spiced horchata drink. First seen in the 1 January 2027 check." },
  { slug: "three-drink-theory-kit", note: "A three-drink kit. First seen in the 1 January 2027 check." },
  { slug: "veggie-meal-for-2", note: "A vegetarian meal for two. First seen in the 1 January 2027 check." },
];

/** Gone between checks — full detail lives on /us/discontinued. */
const LEFT = [
  { slug: "discovery-luxe-box", window: "listed 1 December 2026, absent 1 January 2027" },
  { slug: "supreme-luxe-box", window: "listed 1 December 2026, absent 1 January 2027" },
  { slug: "steak-double-dipping-burritos", window: "listed 20 and 26 November, absent 1 December and 1 January" },
  { slug: "slow-roasted-chicken-double-dipping-burritos", window: "listed 20 and 26 November, absent 1 December and 1 January" },
];

export default function NewItemsPage() {
  const limitedTime = UNIQUE_MENU_ITEMS.filter(
    (i) => i.isLimitedTime && i.onOfficialMenu !== false,
  ).sort((a, b) => a.name.localeCompare(b.name));

  const faqs = [
    {
      question: "What are the newest items at Taco Bell?",
      answer:
        "From this site's own checks of the official menu, the newest additions appeared between 1 December 2026 and 1 January 2027: the 3 Soft Tacos Supreme Combo, Chalupa Supreme Combo, Luxe Cravings Box, Chicken Enchilada Burrito, Quesarito, Ghost Pepper Quesarito, Shredded Beef Nacho Fries, Strawberry Horchata Refresca, Vanilla Spiced Horchata Refresca and Freeze, Three Drink Theory Kit and Veggie Meal for 2. The next check is 1 February 2027.",
    },
    {
      question: "How do you know when an item is new?",
      answer:
        "By comparing dated snapshots of Taco Bell's official menu. This site extracted the full official menu on 20 and 26 November 2026 and read all 16 category pages on 1 December 2026 and 1 January 2027. An item counts as new here only if it is absent from one check and present in the next. That gives a window, not a launch date — the item could have appeared on any day between the two checks — and this page never claims an announcement date.",
    },
    {
      question: "Are the new items limited-time?",
      answer:
        "The menu data this site holds does not say for the January additions, and Taco Bell does not publish end dates in the listings checked here. The limited-time list on this page is the set of dishes flagged limited-time in the site's data as verified on 1 January 2027; availability can end without notice.",
    },
    {
      question: "Did anything leave the menu recently?",
      answer:
        "Yes. Twenty-one listings left between 1 December 2026 and 1 January 2027, including the Discovery and Supreme Luxe Boxes, Fritos Flamin' Hot and the Naked Chicken Chalupa. The discontinued items page has the full evidence table; no discontinuation announcement is claimed for any of them.",
    },
    {
      question: "What replaced the Discovery Luxe Box?",
      answer:
        "In the listings this site checked, the Discovery Luxe Box and Supreme Luxe Box were listed on 1 December 2026 and absent on 1 January 2027, when the Luxe Cravings Box ($10.99 reference price) was first seen and the Build Your Own Luxe Cravings Box ($8.99) was also listed. No announcement calling either box the official replacement could be verified, so this page reports the menu presence only: those are the boxes listed instead.",
    },
    {
      question: "Why do some items appear to come and go?",
      answer:
        "Limited-time items rotate. Baja Midnight, its Dirty Soda version and MTN DEW Zero were absent in the November and December checks and back on 1 January 2027. Extraction misses also happen: the Cantina Chicken Bowl and Nachos BellGrande were missing from the 26 November extraction but present before and after at identical prices, which is treated as a miss, not a removal and return.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/us" },
              { name: "New items", path: "/us/new-items" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "New items" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell new items tracker</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        What actually appeared on the official Taco Bell menu, from this site&apos;s own dated
        checks — not rumour lists. In the 1 January 2027 check, twelve new items appeared,
        including the <strong>Quesarito</strong>, <strong>Luxe Cravings Box</strong> and{" "}
        <strong>Chicken Enchilada Burrito</strong>, while 21 listings left. The next check is{" "}
        {formatDate(NEXT_CHECK)}.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu checks: {CHECKS.map((c) => c.label).join(" · ")} · Source: Taco Bell&apos;s
        official menu (tacobell.com)
      </p>

      <section aria-labelledby="appeared-jan-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="appeared-jan-heading" className="text-xl font-extrabold">
          Appeared between 1 December 2026 and 1 January 2027
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Twelve items were listed on 1 January 2027 that were not listed on 1 December 2026
          and were not previously on this site. Baja Midnight, its Dirty Soda version, MTN DEW
          Zero, the Cheesy Double Beef Burrito, Supreme Nacho Fries and the Build Your Own
          Luxe Cravings Box also returned to the official listings. Prices below are reference
          prices checked 1 January 2027 and vary by location.
        </p>
        <div className="mt-4 space-y-5">
          {APPEARED_JAN.map(({ slug, note }) => {
            const item = menuItem(slug);
            return (
              <div key={slug}>
                <h3 className="text-lg font-bold">
                  <Link href={`/us/item/${item.slug}`} className="text-[#5E2B97] hover:underline">
                    {item.name}
                  </Link>{" "}
                  <span className="text-sm font-semibold text-[#6B6259]">
                    — {priceRangeLabel(item)} reference price, {caloriesLabel(item)}
                  </span>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#232323]">{note}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="appeared-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="appeared-heading" className="text-xl font-extrabold">
          Appeared between 20 and 26 November 2026
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Neither item was in the 20 November extraction of the official menu; both were
          listed on 26 November and 1 December, then absent again on 1 January 2027. The exact launch day inside
          that window is not known from menu data alone, so none is claimed.
        </p>
        <div className="mt-4 space-y-5">
          {APPEARED_NOV.map(({ slug, note }) => {
            const item = menuItem(slug);
            return (
              <div key={slug}>
                <h3 className="text-lg font-bold">
                  <Link href={`/us/item/${item.slug}`} className="text-[#5E2B97] hover:underline">
                    {item.name}
                  </Link>{" "}
                  <span className="text-sm font-semibold text-[#6B6259]">
                    — {priceRangeLabel(item)} reference price, {caloriesLabel(item)}
                  </span>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#232323]">{note}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="dec-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="dec-heading" className="text-xl font-extrabold">
          Between 26 November and 1 December 2026: nothing new
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          The 1 December check read all 16 category pages — 224 listings, 150 unique names —
          and found no dish that was not already in the 26 November extraction. Two names did
          reappear, the Cantina Chicken Bowl and Nachos BellGrande, but both were present on
          20 November at identical prices, so their 26 November absence is treated as an
          extraction miss, not a relaunch. The Build Your Own Luxe Box could not be checked
          that day because it sits in a member-exclusive category outside the 16 public pages.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          No food item changed price or calories between the November and December checks. The
          only figure differences were drink serving sizes: the category pages display the
          large 30 oz serving, while this site records the medium 20 oz values — a display
          difference, not a price rise.
        </p>
      </section>

      <section aria-labelledby="left-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="left-heading" className="text-xl font-extrabold">
          Examples of what left between checks
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          New items are only half the picture. The four examples below — not the full list —
          were each listed in one check and absent from a later one, in the windows shown;
          the{" "}
          <Link href="/us/discontinued" className="font-semibold text-[#5E2B97] hover:underline">
            discontinued items page
          </Link>{" "}
          has the full evidence, and no discontinuation announcement is claimed for any of
          them.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#232323]">
          {LEFT.map(({ slug, window }) => {
            const item = menuItem(slug);
            return (
              <li key={slug}>
                <Link href={`/us/item/${item.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                  {item.name}
                </Link>{" "}
                — {window}. Last verified at {priceRangeLabel(item)},{" "}
                {caloriesLabel(item)}.
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="lto-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="lto-heading" className="text-xl font-extrabold">
          Currently flagged limited-time ({limitedTime.length} dishes)
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Dishes flagged limited-time in this site&apos;s verified menu data (checked 1
          January 2027) that were on the official menu at that check. Limited-time means
          availability can end without notice; the monthly check is how this site catches it.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          {limitedTime.map((item, i) => (
            <span key={item.slug}>
              {i > 0 ? " · " : ""}
              <Link href={`/us/item/${item.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                {item.name}
              </Link>
            </span>
          ))}
        </p>
      </section>

      <section aria-labelledby="method-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="method-heading" className="text-xl font-extrabold">How this tracker works</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#232323]">
          {CHECKS.map((c) => (
            <li key={c.date}>
              <strong>{c.label}:</strong> {c.detail}, from tacobell.com.
            </li>
          ))}
          <li>
            <strong>{formatDate(NEXT_CHECK)}:</strong> next monthly check. Anything that
            appears or disappears will be added here with its window.
          </li>
        </ul>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          An item is only called new when it is absent from one check and present in the next.
          Press releases and social posts are not used as evidence, because a menu listing is
          what decides whether you can actually order the thing. For every change to this
          site&apos;s data, see the{" "}
          <Link href="/us/changes" className="font-semibold text-[#5E2B97] hover:underline">
            changes log
          </Link>
          .
        </p>
      </section>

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

      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">
        This is an independent reference guide, not affiliated with Taco Bell. Prices are
        reference prices that vary by location. Menu presence is reported as of the check
        dates above; restaurants are franchised and participation varies.
      </p>

      <RelatedGuides current="/us/new-items" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
