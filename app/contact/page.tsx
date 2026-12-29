import type { Metadata } from "next";
import ContactForm from "./contact-form";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact Taco Bell Menu Guide — report a wrong price, a nutrition error or a broken link. An independent informational site, not Taco Bell.",
  path: "/contact",
  keywords: ["contact Taco Bell Menu Guide", "report a menu error"],
});

// BreadcrumbList matching the visible trail below (Home > Contact Us).
const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/us" },
  { name: "Contact Us", path: "/contact" },
]);

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Contact Us" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">Contact Us</h1>

      <div className="mt-6 rounded-lg border border-[#5E2B97]/25 bg-[#5E2B97]/5 p-4 text-sm text-neutral-700">
        <p className="font-semibold text-[#5E2B97]">Independent guide — not Taco Bell</p>
        <p className="mt-1">
          This site is an independent informational guide. It is not Taco Bell, and it cannot take, change, refund or
          track orders. For anything about a real order, please contact your local Taco Bell restaurant directly.
        </p>
      </div>

      <p className="mt-6 leading-relaxed text-neutral-700">
        Use the form below to report a wrong price, a calorie or allergen figure that looks off, an item that has been
        discontinued, or a broken link — or to suggest something that would make this guide better. Corrections from
        readers are one of the main ways the guide stays accurate.
      </p>

      <p className="mt-3 leading-relaxed text-neutral-700">
        Email us directly at{" "}
        <a href="mailto:contact@tacobellmenuguide.com" className="font-medium text-[#5E2B97] hover:underline">
          contact@tacobellmenuguide.com
        </a>
        , or use the form below — it opens your own email app with the message addressed to us, ready to send. To
        report a correction,{" "}
        <a
          href="mailto:contact@tacobellmenuguide.com?subject=Correction%20report%20%E2%80%94%20Taco%20Bell%20Menu%20Guide"
          className="font-medium text-[#5E2B97] hover:underline"
        >
          email a correction report
        </a>{" "}
        and include the page link, what looks wrong, and a source if you have one. We check every report against
        Taco Bell&apos;s own published menu or nutrition table; if the report is right, we correct the page and update
        its last-checked date, alongside our monthly re-check.
      </p>

      <ContactForm />

      <p className="mt-8 border-t border-neutral-200 pt-4 text-sm text-neutral-600">
        Last updated: 29 December 2026.
      </p>
      <div className="mt-8 border-t border-neutral-200 pt-4">
        <ReviewedBy />
      </div>
    </article>
  );
}
