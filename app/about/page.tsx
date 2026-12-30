import type { Metadata } from "next";
import { pageMetadata, buildWebPageJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AuthorBox, ReviewedBy } from "@/components/AuthorBox";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "About Taco Bell Menu Guide: an independent, free guide to the Taco Bell menu in the US — prices, calories, nutrition and deals, checked against public sources.",
  path: "/about",
  keywords: ["about Taco Bell Menu Guide", "independent Taco Bell guide"],
});

const jsonLd = buildWebPageJsonLd({
  path: "/about",
  title: "About Us",
  description:
    "About Taco Bell Menu Guide: an independent, free guide to the Taco Bell menu in the US.",
  datePublished: "2026-11-20",
  dateModified: "2026-12-04",
});

// BreadcrumbList matching the visible trail below (Home > About Us).
const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/us" },
  { name: "About Us", path: "/about" },
]);

// The guide team behind the site. Only what is true is stated: the team
// edits the site and reviews its data. No biography, credentials or
// photo are claimed, and no individual is named.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Taco Bell Menu Guide",
  description:
    "Taco Bell Menu Guide is an independent menu guide. Its team checks the menu data against Taco Bell's own published sources and reviews prices, calories and allergen notes before they are published.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "About Us" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">
        About Taco Bell Menu Guide
      </h1>
      <div className="mt-3">
        <ReviewedBy />
      </div>

      <div className="mt-6 rounded-lg border border-[#5E2B97]/25 bg-[#5E2B97]/5 p-4 text-sm text-neutral-700">
        <p className="font-semibold text-[#5E2B97]">Independent guide — not Taco Bell</p>
        <p className="mt-1">
          This site is an independent informational guide. It is not owned by, operated by, affiliated with, or
          endorsed by Taco Bell, Yum! Brands, or any Taco Bell franchisee. You cannot order food here.
        </p>
      </div>

      <p className="mt-6 leading-relaxed text-neutral-700">
        Taco Bell Menu Guide exists for one simple reason: deciding what to eat should not take longer than eating it.
        The Taco Bell menu changes often — items come and go, prices shift from one town to the next, and nutrition
        figures are scattered across PDFs and product pages. We pull that information together in one place, in plain
        English, so you can compare items, check calories, and spot a good deal before you get to the counter or the
        drive-thru speaker.
      </p>

      <AuthorBox />

      <h2 className="mt-8 text-xl font-bold text-neutral-900">What you will find here</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-neutral-700">
        <li>
          <strong>The full US menu</strong> — 152 unique dishes we have verified, grouped by category, from tacos and
          burritos to breakfast, combos, sides, desserts and drinks.
        </li>
        <li>
          <strong>The UK menu too</strong> — 93 dishes across 13 categories, with delivery reference prices and
          calories.
        </li>
        <li>
          <strong>Price ranges</strong> — what an item typically costs, with the honest caveat that real prices vary
          by location. See our{" "}
          <a href="/data-accuracy" className="font-medium text-[#5E2B97] hover:underline">
            data accuracy page
          </a>{" "}
          for how we handle that.
        </li>
        <li>
          <strong>Calories and nutrition</strong> — per-item calories, macros and allergen notes, so you can make an
          informed choice rather than a guess.
        </li>
        <li>
          <strong>Deals and value</strong> — the current value menu (now called the Luxe Value Menu), combos and
          limited-time offers, with what is actually included.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">How we check our information</h2>
      <p className="mt-3 leading-relaxed text-neutral-700">
        Every price, calorie count and allergen note on this site is checked against public sources
        — Taco Bell&apos;s own published nutrition information and menus first, then other reputable
        secondary sources where the official figures are not published. Our main sources are
        Taco Bell&apos;s own menu pages at{" "}
        <a
          href="https://www.tacobell.com/food"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#5E2B97] hover:underline"
        >
          tacobell.com/food
        </a>{" "}
        and Taco Bell&apos;s own nutrition table, published through Nutritionix, which supplies the
        calories, macros and allergen figures for each item. Nothing is invented: if we cannot
        verify a value, we say so plainly instead of guessing. Each item page carries the date it
        was last checked and a link to its source, and our{" "}
        <a href="/editorial-policy" className="font-medium text-[#5E2B97] hover:underline">
          editorial policy
        </a>{" "}
        explains the full process, including how we handle corrections.
      </p>
      <p className="mt-3 leading-relaxed text-neutral-700">
        <strong>How often we re-check:</strong> the whole menu is re-checked against Taco Bell&apos;s
        own published sources on the 1st of each month, starting 1 December 2026, and whenever
        Taco Bell updates its menu in between — we take updated data from tacobell.com as it is
        published and apply verified updates with the source link and the new verification date
        recorded on the page. See the{" "}
        <a href="/data-accuracy" className="font-medium text-[#5E2B97] hover:underline">
          data accuracy page
        </a>{" "}
        for the full schedule.
      </p>
      <p className="mt-3 leading-relaxed text-neutral-700">
        Menus and prices change, and franchise locations set their own prices. That is why we show ranges rather than
        a single “official” price, and why we ask you to confirm the price at your own restaurant before ordering.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">What this site is not</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-neutral-700">
        <li>Not Taco Bell, and not a Taco Bell franchise. We have no connection to the company.</li>
        <li>Not an ordering service. You cannot place, pay for, change or track an order here.</li>
        <li>Not a source of medical or dietary advice. Nutrition and allergen information is reference material only.</li>
        <li>Not a paid promotion channel. No restaurant, brand or advertiser pays to have items listed or ranked.</li>
      </ul>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Free to use</h2>
      <p className="mt-3 leading-relaxed text-neutral-700">
        There is no account to create and no fee to browse the menu, check nutrition or compare prices. If you spot
        something wrong — a price that has moved, an item that has disappeared, a calorie count that looks off — please
        tell us through the{" "}
        <a href="/contact" className="font-medium text-[#5E2B97] hover:underline">
          contact page
        </a>
        , or email{" "}
        <a href="mailto:contact@tacobellmenuguide.com" className="font-medium text-[#5E2B97] hover:underline">
          contact@tacobellmenuguide.com
        </a>
        . Corrections from readers are one of the main ways this guide stays accurate: every report is checked
        against Taco Bell&apos;s own published sources, confirmed errors are corrected with the page&apos;s
        last-checked date updated, and the whole menu is also re-checked monthly.
      </p>

      <p className="mt-8 border-t border-neutral-200 pt-4 text-sm text-neutral-600">
        Last updated: 29 December 2026. Taco Bell and related marks are trademarks of Taco Bell IP Holder, LLC / Yum!
        Brands. Their use here is only to identify the restaurant whose menu this guide describes.
      </p>
    </article>
  );
}
