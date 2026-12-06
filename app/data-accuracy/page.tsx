import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EDITOR_NAME } from "@/lib/site";
import { ReviewedBy } from "@/components/AuthorBox";

export const metadata: Metadata = pageMetadata({
  title: "Data Accuracy",
  description:
    "How Taco Bell Menu Guide keeps prices, calories and allergen information accurate: sources, verification dates, price ranges, and the 'Not verified' policy.",
  path: "/data-accuracy",
  keywords: ["Taco Bell menu data accuracy", "how we verify Taco Bell prices"],
});

// BreadcrumbList matching the visible trail below (Home > Data Accuracy).
const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/us" },
  { name: "Data Accuracy", path: "/data-accuracy" },
]);

export default function DataAccuracyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 leading-relaxed text-neutral-700">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Data Accuracy" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">Data Accuracy</h1>
      <p className="mt-2 text-sm text-neutral-500">Last updated: 4 December 2026</p>
      <p className="mt-2 text-sm text-neutral-700">
        Reviewed by <span className="font-semibold text-neutral-900">{EDITOR_NAME}</span>, owner and
        editor of this independent menu guide.
      </p>

      <p className="mt-6">
        A menu guide is only useful if you can trust it. This page explains where our numbers come from, what their
        limits are, and what happens when we cannot verify something. If you spot an error, you can report it through
        the{" "}
        <a href="/contact" className="font-medium text-[#5E2B97] hover:underline">
          contact page
        </a>
        . Please note, though: there is currently no contact email address for this site, and the contact form does
        not send your message anywhere yet, so a report sent through the form will not reach us. Until a working
        contact address is set up, errors are caught and fixed through our own monthly re-check against Taco
        Bell&apos;s own published sources.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Where the data comes from</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6">
        <li>
          <strong>Nutrition and allergens:</strong> Taco Bell&apos;s own published nutrition information is the
          primary source — specifically Taco Bell&apos;s own nutrition table, published through Nutritionix,
          which supplies the per-item calories, macros and allergen figures. Each item page links to its own
          nutrition source. Where an official figure is not published, we use reputable secondary sources and say so.
        </li>
        <li>
          <strong>Prices:</strong> public sources including published menus and price listings, starting with
          Taco Bell&apos;s own menu pages at{" "}
          <a
            href="https://www.tacobell.com/food"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#5E2B97] hover:underline"
          >
            tacobell.com/food
          </a>
          . Taco Bell does not publish one national price list, and franchise locations set their own prices — which
          is why we show ranges.
        </li>
        <li>
          <strong>Menu composition:</strong> official menus and item listings, cross-checked against the same sources
          above.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Prices are ranges, not promises</h2>
      <p className="mt-3">
        A price shown on this site is a reference range: what an item typically costs across US locations, based on the
        sources above. Your restaurant may charge more or less. Prices change over time and vary by state, city and
        franchise. Always confirm the price at the restaurant before ordering. Nothing on this site is an offer to sell
        food at a stated price.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Nutrition figures describe a standard item</h2>
      <p className="mt-3">
        Calorie and nutrition figures describe the item as standardly prepared, according to the source. Customizing
        an item — extra cheese, no sauce, a different protein — changes the numbers. Recipes, ingredients and suppliers
        also change. Treat the figures as a guide for comparing items, not as an exact measurement of what is on your
        tray. They are not medical or dietary advice; if you have an allergy or a medical condition, confirm
        ingredients with the restaurant and speak to a qualified professional.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">The “Not verified” policy</h2>
      <p className="mt-3">
        We never invent a value. If a price, calorie count or allergen note cannot be traced to a source, the page
        says <strong>“Not verified”</strong> instead of showing a number. A missing figure is a gap we are working to
        fill; a made-up figure would be worse than no figure at all. If you can point us to a reliable source for a
        “Not verified” value, please do — but note the contact form does not send your message anywhere yet (see
        “How errors are handled” below), so we keep checking sources ourselves in the monthly re-check as well.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Verification dates and review schedule</h2>
      <p className="mt-3">
        Each item page shows the date its information was last checked and a link to its source. The whole menu is
        re-checked against Taco Bell&apos;s own published sources on the 1st of each month, starting 1 December
        2026. In between, whenever Taco Bell updates its menu, we take the updated data from tacobell.com as it is
        published and apply verified updates, recording the source link and the new verification date on the page.
        Nutrition figures are re-checked against Taco Bell&apos;s own nutrition table when it changes. A
        last-checked date is not a guarantee that nothing has changed since — it is a record of when we last confirmed
        the information, so you can judge its freshness.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">How errors are handled</h2>
      <p className="mt-3">
        When an error is reported or found, we check it against the official source — Taco Bell&apos;s own published
        menu or nutrition table — and correct the page, updating the page&apos;s last-checked date and recording the
        source link. We do not remove an error report or hide that a correction was made. See the{" "}
        <a href="/editorial-policy" className="font-medium text-[#5E2B97] hover:underline">
          editorial policy
        </a>{" "}
        for the full corrections process.
      </p>
      <p className="mt-3">
        You can report an error through the{" "}
        <a href="/contact" className="font-medium text-[#5E2B97] hover:underline">
          contact page
        </a>
        . Please note, honestly: there is currently no contact email address for this site, and the contact form does
        not send your message anywhere — so a report sent through the form will not reach us yet. Until a working
        contact address is set up, errors are caught and fixed through our own monthly re-check against Taco
        Bell&apos;s own published sources.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">What we cannot guarantee</h2>
      <p className="mt-3">
        We cannot guarantee that every figure on this site is current or error-free. Menus change, prices move, and
        sources themselves are sometimes out of date. Use this guide as a starting point and verify anything important
        — especially prices and allergen information — with the restaurant itself.
      </p>
      <div className="mt-8 border-t border-neutral-200 pt-4">
        <ReviewedBy />
      </div>
    </article>
  );
}
