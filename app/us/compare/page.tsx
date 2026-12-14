import type { Metadata } from "next";
import Link from "next/link";
import { MENU_ITEMS } from "@/lib/data/menu";
import { formatDate, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import CompareTable from "@/components/CompareTable";
import { ReviewedBy } from "@/components/AuthorBox";
import { buildFaqJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Compare Taco Bell Items Side by Side (US)",
  description:
    "Compare up to three Taco Bell items side by side: reference price, calories and vegetarian status. Prices are ranges and vary by location.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/us/compare" },
};

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const raw = typeof sp.ids === "string" ? sp.ids : "";
  const slugs = [...new Set(raw.split(",").map((s) => s.trim()).filter(Boolean))].slice(0, 3);
  const updated = latestVerified(MENU_ITEMS);

  const faqs = [
    {
      question: "How many Taco Bell items can I compare at once?",
      answer:
        "Up to three. Add items with “Add to compare” on any menu card — they appear in the tray at the bottom of the screen — or open this page with up to three items chosen.",
    },
    {
      question: "What does the comparison show?",
      answer:
        "Reference price, calories, protein, sodium and vegetarian status side by side, where each figure is verified. Where a figure is not verified, the table says so instead of guessing.",
    },
    {
      question: "Are the compared prices exact?",
      answer:
        "No. Prices are reference price ranges and vary by location, because Taco Bell restaurants are franchised and set their own prices.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      {/* WebApplication: this page is a real interactive tool. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ 
          __html: JSON.stringify(
            buildWebApplicationJsonLd({
              name: "Compare Taco Bell Items",
              path: "/us/compare",
              description:
                "Compare up to three Taco Bell items side by side: reference price, calories, protein, sodium and vegetarian status from verified menu data.",
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Compare" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Compare items</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Compare up to three items side by side. Add items with “Add to compare” on any menu card —
        they appear in the tray at the bottom of the screen. Prices are reference price ranges and vary by location.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      {/* The table is a client component: with no ?ids= link it reads the
          compare tray's localStorage selection on mount (see CompareTable). */}
      <CompareTable initialSlugs={slugs} />

      {slugs.length > 3 ? (
        <p className="mt-4 text-sm text-[#6B6259]">Only the first three items are compared.</p>
      ) : null}

      <p className="mt-4 text-sm">
        <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">
          Browse the full menu →
        </Link>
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

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
