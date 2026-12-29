import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EDITOR_NAME } from "@/lib/site";
import { ReviewedBy } from "@/components/AuthorBox";

export const metadata: Metadata = pageMetadata({
  title: "Editorial Policy",
  description:
    "How Taco Bell Menu Guide researches, verifies and corrects its content: independent, no paid listings, no invented prices or nutrition figures.",
  path: "/editorial-policy",
  keywords: ["editorial policy", "how we verify Taco Bell prices"],
});

// BreadcrumbList matching the visible trail below (Home > Editorial Policy).
const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/us" },
  { name: "Editorial Policy", path: "/editorial-policy" },
]);

export default function EditorialPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 leading-relaxed text-neutral-700">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Editorial Policy" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">Editorial Policy</h1>
      <p className="mt-2 text-sm text-neutral-600">Last updated: 29 December 2026</p>
      <p className="mt-2 text-sm text-neutral-700">
        Reviewed by <span className="font-semibold text-neutral-900">{EDITOR_NAME}</span>, the
        editors of this independent menu guide.
      </p>

      <p className="mt-6">
        This page explains how Taco Bell Menu Guide decides what to publish, how it checks its facts, and how it fixes
        mistakes. The short version: we are independent, we do not take payment for listings, and we never invent a
        price, a calorie count or any other figure.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Independence</h2>
      <p className="mt-3">
        This site is an independent informational guide. It is not owned by, operated by, affiliated with, or endorsed
        by Taco Bell, Yum! Brands, or any Taco Bell franchisee. No restaurant, brand or advertiser pays to have an item
        listed, featured, ranked higher, or described more favorably. There are no sponsored listings and no paid
        placements anywhere on the site today.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">What we publish</h2>
      <p className="mt-3">
        We publish the Taco Bell menu as we can verify it: item names, descriptions, categories, price ranges,
        calories, nutrition figures and allergen notes, plus deals and value-menu information. The guide covers the
        United States (152 unique dishes across 16 categories) and the United Kingdom (93 dishes across 13
        categories), in English. We do not publish rumors about unannounced items, and we do not
        publish prices or nutrition figures we cannot trace to a source.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">How we verify information</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6">
        <li>
          <strong>Official sources first.</strong> Taco Bell&apos;s own published nutrition information
          and menus are the preferred source for calories, nutrition and allergens — in practice
          that means Taco Bell&apos;s own menu pages at{" "}
          <a
            href="https://www.tacobell.com/food"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#5E2B97] hover:underline"
          >
            tacobell.com/food
          </a>{" "}
          and Taco Bell&apos;s own nutrition table, published through Nutritionix, which supplies
          the per-item calories, macros and allergen figures. Each item page links to its own
          source so any reader can check it.
        </li>
        <li>
          <strong>Reputable secondary sources next.</strong> Where official figures are not published — for example,
          for prices, which vary by location — we use other reputable public sources and cross-check where possible.
        </li>
        <li>
          <strong>Ranges, not false precision.</strong> Because franchise locations set their own prices, we publish
          price ranges rather than a single figure presented as “the” price.
        </li>
        <li>
          <strong>“Not verified” instead of a guess.</strong> If a value cannot be verified, the page says so plainly.
          A missing figure is honest; an invented one is not.
        </li>
        <li>
          <strong>Dates on the page.</strong> Item pages carry the date the information was last checked, so readers
          can judge how fresh it is.
        </li>
      </ol>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Corrections</h2>
      <p className="mt-3">
        Menus and prices change, and mistakes happen. When an error is found, we check it against the official
        source — Taco Bell&apos;s own published menu or nutrition table — and correct the page, updating the
        page&apos;s last-checked date and recording the source link so readers can see where the corrected figure
        came from. We do not silently rewrite history: significant corrections update the page&apos;s
        last-checked date.
      </p>
      <p className="mt-3">
        Readers can report an error by emailing{" "}
        <a
          href="mailto:contact@tacobellmenuguide.com?subject=Correction%20report%20%E2%80%94%20Taco%20Bell%20Menu%20Guide"
          className="font-medium text-[#5E2B97] hover:underline"
        >
          contact@tacobellmenuguide.com
        </a>{" "}
        or through the{" "}
        <a href="/contact" className="font-medium text-[#5E2B97] hover:underline">
          contact page
        </a>
        . Please include the page link, what looks wrong, and a source if you have one. How a correction is
        processed: we read the report, check the claim against Taco Bell&apos;s own published menu or nutrition
        table, and — if the report is right — correct the page, record the source link, and update the page&apos;s
        last-checked date. If the official source still shows the figure we publish, we keep it and note the
        discrepancy in our next monthly re-check (see “Review schedule” below).
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">What we do not do</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6">
        <li>We do not give medical, dietary or allergy advice. Nutrition and allergen information is reference material only.</li>
        <li>We do not take orders, handle payments, or deal with complaints about a restaurant visit.</li>
        <li>We do not copy large amounts of text from Taco Bell or any other source; descriptions on this site are written by us.</li>
        <li>We do not use deceptive search tactics — no keyword stuffing, no hidden text, no pages that exist only to rank.</li>
      </ul>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Review schedule</h2>
      <p className="mt-3">
        The whole menu is re-checked against Taco Bell&apos;s own published sources on the 1st of each month,
        starting 1 December 2026. In between, whenever Taco Bell updates its menu, we take the updated data from
        tacobell.com as it is published and apply verified updates, recording the source link and the new
        verification date on the page. Nutrition figures are re-checked against Taco Bell&apos;s own nutrition
        table when it changes. The exact review dates are shown on the relevant pages, and our{" "}
        <a href="/data-accuracy" className="font-medium text-[#5E2B97] hover:underline">
          data accuracy page
        </a>{" "}
        explains the process in more detail.
      </p>
      <div className="mt-8 border-t border-neutral-200 pt-4">
        <ReviewedBy />
      </div>
    </article>
  );
}
