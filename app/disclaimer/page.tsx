import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer",
  description:
    "Disclaimer for Taco Bell Menu Guide: independent guide, not affiliated with Taco Bell. Prices vary by location; nutrition is reference only, not medical advice.",
  path: "/disclaimer",
  keywords: ["disclaimer", "Taco Bell Menu Guide disclaimer"],
});

// BreadcrumbList matching the visible trail below (Home > Disclaimer).
const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/us" },
  { name: "Disclaimer", path: "/disclaimer" },
]);

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 leading-relaxed text-neutral-700">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Disclaimer" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">Disclaimer</h1>
      <p className="mt-2 text-sm text-neutral-500">Last updated: 20 November 2026</p>

      <div className="mt-6 rounded-lg border border-[#5E2B97]/25 bg-[#5E2B97]/5 p-4 text-sm">
        <p className="font-semibold text-[#5E2B97]">Independent guide — not Taco Bell</p>
        <p className="mt-1">
          Taco Bell Menu Guide is an independent informational website. It is not owned by, operated by, affiliated
          with, or endorsed by Taco Bell, Yum! Brands, or any Taco Bell franchisee. You cannot order food here.
        </p>
      </div>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Prices vary by location</h2>
      <p className="mt-3">
        Prices on this site are reference ranges collected from public sources. Taco Bell restaurants set their own
        prices, and franchise locations in particular may charge more or less than the range shown. Prices also change
        over time. The figure on this site is a guide, not a quote — always check the price at your own restaurant
        before ordering.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Menus change</h2>
      <p className="mt-3">
        Items are added, removed or changed, and availability varies by location and by time of day — breakfast items,
        for example, are only served during breakfast hours. An item listed on this site may not be available at your
        restaurant. Availability shown here is a guide, not a promise.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Nutrition and allergens — not medical advice</h2>
      <p className="mt-3">
        Calorie, nutrition and allergen information is published for general reference only. It is not medical advice,
        dietary advice or allergy advice, and it is not a substitute for professional guidance. Figures come from
        Taco Bell&apos;s published nutrition information and other public sources (see our{" "}
        <a href="/data-accuracy" className="font-medium text-[#5E2B97] hover:underline">
          data accuracy page
        </a>
        ), and they describe a standard preparation — your item may be prepared differently. Ingredients and suppliers
        change, and cross-contact with allergens can happen in any kitchen. If you have a food allergy, a medical
        condition, or a dietary restriction, confirm ingredients and preparation directly with the restaurant before
        eating, and speak to a qualified professional for advice about your diet.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">No guarantee of accuracy</h2>
      <p className="mt-3">
        We check our information against public sources and correct errors when they are reported, but we do not
        guarantee that any price, calorie count, allergen note or item description on this site is complete, current or
        error-free. Use the information as a starting point and verify anything important with the restaurant itself.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Trademarks</h2>
      <p className="mt-3">
        Taco Bell, the Taco Bell logo, and menu item names are trademarks of Taco Bell IP Holder, LLC and/or Yum!
        Brands, Inc. They are used on this site only to identify the restaurant and items being described. Nothing on
        this site implies sponsorship or endorsement by Taco Bell or Yum! Brands.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">External links</h2>
      <p className="mt-3">
        This site links to other websites, including Taco Bell&apos;s official site. We do not control those sites and
        are not responsible for their content, availability or policies.
      </p>
      <div className="mt-8 border-t border-neutral-200 pt-4">
        <ReviewedBy />
      </div>
    </article>
  );
}
