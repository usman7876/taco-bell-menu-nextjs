import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "Terms of use for Taco Bell Menu Guide: an independent informational site. Prices are reference ranges, nutrition is reference only, and no orders are taken.",
  path: "/terms",
  keywords: ["terms of use", "Taco Bell Menu Guide terms"],
});

// BreadcrumbList matching the visible trail below (Home > Terms of Use).
const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/us" },
  { name: "Terms of Use", path: "/terms" },
]);

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 leading-relaxed text-neutral-700">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Terms of Use" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">Terms of Use</h1>
      <p className="mt-2 text-sm text-neutral-600">Last updated: 29 December 2026</p>

      <p className="mt-6">
        By using Taco Bell Menu Guide, you agree to these terms. If you do not agree, please do not use the site.
        These terms are written in plain English on purpose — but they are still the terms that govern your use of the
        site.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">1. What this site is</h2>
      <p className="mt-3">
        Taco Bell Menu Guide is an independent informational website about the Taco Bell menu in the United States
        and the United Kingdom. It
        publishes menu, price, calorie, nutrition and allergen information for reference. It is not owned by, operated
        by, affiliated with, or endorsed by Taco Bell, Yum! Brands, or any Taco Bell franchisee, and it is not a place
        to order food.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">2. Prices are reference ranges, not quotes</h2>
      <p className="mt-3">
        Prices on this site are reference ranges gathered from public sources. Taco Bell restaurants — including
        franchise locations — set their own prices, and prices change over time. The price at your restaurant may be
        higher or lower than the range shown here. Always confirm the price at the restaurant before ordering. Nothing
        on this site is an offer to sell food at a stated price.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">3. Nutrition and allergen information is reference only</h2>
      <p className="mt-3">
        Calorie, nutrition and allergen figures are published for general reference, based on the sources described on
        our{" "}
        <a href="/data-accuracy" className="font-medium text-[#5E2B97] hover:underline">
          data accuracy page
        </a>
        . They are not medical, dietary or allergy advice. Recipes, ingredients and preparation vary by location, and
        cross-contact can occur in kitchens. If you have an allergy, a medical condition, or a dietary restriction,
        confirm ingredients directly with the restaurant before eating. See the{" "}
        <a href="/disclaimer" className="font-medium text-[#5E2B97] hover:underline">
          disclaimer
        </a>{" "}
        for the full statement.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">4. No orders, no payments</h2>
      <p className="mt-3">
        You cannot place, pay for, change, cancel or track a food order through this site. The contact form and
        our email address (contact@tacobellmenuguide.com) are for questions and correction reports about this
        guide only. Any order you place with a Taco Bell restaurant is a
        transaction between you and that restaurant, governed by its own terms.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">5. Acceptable use</h2>
      <p className="mt-3">
        You may browse and read the site for personal, non-commercial use. You agree not to misuse the site — for
        example, by trying to disrupt it, scrape it aggressively in a way that harms its availability, or present its
        content as your own work or as an official Taco Bell publication.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">6. Intellectual property</h2>
      <p className="mt-3">
        The writing, layout and organization of this guide are ours. Taco Bell, the Taco Bell logo, menu item names and
        other marks are trademarks of Taco Bell IP Holder, LLC and/or Yum! Brands. They are used here only to identify
        the restaurant and items this guide describes — a nominative use that does not imply affiliation or endorsement.
        Do not copy our content and present it as an official Taco Bell resource.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">7. Accuracy and liability</h2>
      <p className="mt-3">
        We work hard to keep information accurate and current, and we correct errors when they are reported. Even so,
        menus, prices and nutrition figures change, and mistakes happen. The site and its content are provided “as is”,
        without warranties of any kind. To the fullest extent permitted by law, we are not liable for any loss or harm
        arising from your reliance on information on this site — including a price that differs at the restaurant, or a
        reaction to food you ate after reading allergen information here. Confirm anything important with the
        restaurant itself.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">8. Links to other sites</h2>
      <p className="mt-3">
        This site links to other websites, including Taco Bell&apos;s official site. We do not control those sites and
        are not responsible for their content, prices or policies.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">9. Changes</h2>
      <p className="mt-3">
        We may update these terms from time to time. The updated terms will be posted on this page with a new “last
        updated” date, and continued use of the site after an update means you accept the updated terms.
      </p>
      <div className="mt-8 border-t border-neutral-200 pt-4">
        <ReviewedBy />
      </div>
    </article>
  );
}
