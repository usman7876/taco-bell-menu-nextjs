import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";

export const metadata: Metadata = pageMetadata({
  // Was a plain object with title "Choose Your Country — Taco Bell Menu":
  // the layout template then appended "| Taco Bell Menu" a second time.
  // pageMetadata() applies the suffix once, so the rendered title is now
  // "Choose Your Country | Taco Bell Menu".
  title: "Choose Your Country",
  description:
    "Choose your country. The United States and United Kingdom menus are live; Canada and India are coming soon and their data has not been verified.",
  path: "/us/country",
});

const COUNTRIES = [
  {
    code: "US",
    name: "United States",
    status: "live" as const,
    note: "Full menu live — prices, calories and nutrition verified against published sources.",
    href: "/us",
  },
  {
    code: "UK",
    name: "United Kingdom",
    status: "live" as const,
    note: "Full menu live — 93 dishes across 13 categories, with delivery reference prices from Just Eat, Taco Bell Holborn, checked 30 November 2026.",
    href: "/uk",
  },
  {
    code: "CA",
    name: "Canada",
    status: "soon" as const,
    note: "Coming soon — data not yet verified.",
    href: null,
  },
  {
    code: "IN",
    name: "India",
    status: "soon" as const,
    note: "Coming soon — data not yet verified.",
    href: null,
  },
];

export default function CountryPage() {
  const faqs = [
    {
      question: "Which countries does this site cover?",
      answer:
        "The United States and United Kingdom menus are live. Canada and India are coming soon — their data has not been verified yet, and no menu pages exist for them.",
    },
    {
      question: "Why is there only a US and UK menu?",
      answer:
        "Taco Bell menus, prices and nutrition differ by country, so each country's menu has to be checked separately against that country's published sources. The US menu was checked first, then the UK menu; the other countries follow when their data is verified.",
    },
    {
      question: "Are UK prices the same as US prices?",
      answer:
        "No — the menus and prices are different, and the UK prices on this site are delivery reference prices from Just Eat, Taco Bell Holborn, London, seen 30 November 2026, because Taco Bell UK publishes no prices on its own site. Delivery prices are higher than in-store, and prices vary by location.",
    },
    {
      question: "Can I see the Canada or India menu here yet?",
      answer:
        "No — there are no menu pages for those countries yet. Until their data is verified, this site shows only the US and UK menus.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Country", path: "/us/country" }])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Country" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Choose your country</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell menus, prices and nutrition differ by country. The United States and United
        Kingdom menus are available — Canada and India are coming soon, and no menu pages exist
        for them yet.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {COUNTRIES.map((c) => (
          <article
            key={c.code}
            className={`rounded-md border bg-white p-5 ${
              c.status === "live" ? "border-[#5E2B97]" : "border-[#E7DED2]"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold">
                {c.name} <span className="text-sm font-bold text-[#6B6259]">({c.code})</span>
              </h2>
              {c.status === "live" ? (
                <span className="rounded-sm bg-[#F3EEFB] px-2 py-0.5 text-xs font-bold text-[#5E2B97]">Live</span>
              ) : (
                <span className="rounded-sm bg-[#E9B44C]/30 px-2 py-0.5 text-xs font-bold text-[#7A5A00]">Coming soon</span>
              )}
            </div>
            <p className="mt-2 text-sm text-[#6B6259]">{c.note}</p>
            {c.href ? (
              <Link
                href={c.href}
                className="mt-4 inline-flex min-h-11 items-center rounded-md bg-[#5E2B97] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4A2178]"
              >
                Browse the {c.code === "UK" ? "UK" : "US"} menu →
              </Link>
            ) : (
              <p className="mt-4 text-sm font-semibold text-[#6B6259]">
                No menu pages for {c.name} yet.
              </p>
            )}
          </article>
        ))}
      </div>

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

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
