import type { Metadata } from "next";
import Link from "next/link";
import { mealBuilderCombos } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import MealBuilder from "@/components/MealBuilder";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Enter your budget and build a Taco Bell meal that fits: main + side + drink combos with prices and calories shown. Reference prices vary by location.";
  return pageMetadata({
    title: "Taco Bell Meal Builder — Meals for Your Budget",
    description,
    path: "/us/meal-builder",
    keywords: [
      "taco bell meal builder",
      "taco bell budget meal",
      "taco bell meal under $5",
      "taco bell cheap meal",
    ],
  });
}

// The meal builder shows combinations of real dishes with verified
// prices only — one main + one side + one drink. Totals are sums of
// midpoint reference prices (the average of each dish's listed price
// range), tax is not included, and prices vary by location. Nothing on
// this page is an order: this site takes no orders and is not affiliated
// with Taco Bell.
export default function MealBuilderPage() {
  const example = mealBuilderCombos(5);
  const cheapest = example.cheapestTotal;

  const faqs = [
    {
      question: "How does the Taco Bell meal builder work?",
      answer:
        "Type an amount in dollars and the tool shows full meals — one main, one side and one drink — whose combined price fits under that amount. Every meal is built from real dishes with verified prices, and each one shows its arithmetic: the three prices added up to the total.",
    },
    {
      question: "Are the prices exact?",
      answer:
        "No. Each dish's price is the middle of its reference price range (the average of the lowest and highest listed prices), and prices vary by location. The total is a reference-price sum, and tax is not included — what you actually pay will differ.",
    },
    {
      question: "What is the cheapest full meal at Taco Bell?",
      answer:
        cheapest != null
          ? `The cheapest possible full meal (one main + one side + one drink) adds up to $${cheapest.toFixed(2)} in midpoint reference prices. Type a lower amount into the builder and it will tell you plainly that no meal fits, instead of showing an empty page.`
          : "No full meal can be built from dishes with verified prices yet.",
    },
    {
      question: "Why do some meals say “calories Not verified”?",
      answer:
        "Calories are shown only where Taco Bell publishes a verified figure for that dish. If any dish in a meal has no verified calories, the meal's calorie total says “Not verified” rather than guessing — the individual dishes that do have a figure still show theirs.",
    },
    {
      question: "Can I order a meal from this page?",
      answer:
        "No. This is an independent reference guide only — there is no ordering, payment or delivery here. Use the meal builder to plan, then order through Taco Bell directly.",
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
              { name: "Meal Builder", path: "/us/meal-builder" },
            ]),
          ),
        }}
      />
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
              name: "Taco Bell Meal Builder",
              path: "/us/meal-builder",
              description:
                "Build a Taco Bell meal for your budget: main, side and drink combinations from verified reference prices, with the arithmetic shown.",
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Meal Builder" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell meal builder: build a meal for your budget</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Type an amount in dollars and see full meals that fit under it. Every meal is one main +
        one side + one drink, built only from dishes with a verified price. The most filling meals
        come first. Try $5 below, or type your own amount.
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How the totals work: each dish&apos;s price is the middle of its reference price range —
        the average of the lowest and highest listed prices. The meal total is those three
        midpoints added together, and tax is not included. Prices are reference ranges and vary by
        location, so what you actually pay will differ. Calories are shown where verified; where
        Taco Bell publishes no calorie figure, the page says &ldquo;Not verified&rdquo; rather
        than guessing.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Last updated: {formatDate("2026-11-26")}
      </p>

      <div className="mt-8">
        <MealBuilder />
      </div>

      <section aria-labelledby="tips-heading" className="mt-12">
        <h2 id="tips-heading" className="text-2xl font-extrabold">More ways to plan a cheap meal</h2>
        <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
          If you only want single dishes, the{" "}
          <Link href="/us/under-5-dollars" className="font-semibold text-[#5E2B97] hover:underline">
            under $5 guide
          </Link>{" "}
          lists every dish under $5, cheapest first. To compare dishes by value, see the{" "}
          <Link href="/us/best-value" className="font-semibold text-[#5E2B97] hover:underline">
            best-value ranking
          </Link>{" "}
          (most calories per dollar) and the{" "}
          <Link href="/us/deals" className="font-semibold text-[#5E2B97] hover:underline">
            deals page
          </Link>{" "}
          for the value menu, combos and party packs. To compare up to three dishes side by side,
          use the{" "}
          <Link href="/us/compare" className="font-semibold text-[#5E2B97] hover:underline">
            compare page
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
        This meal builder is a planning tool only. Prices are reference ranges and vary by
        location, tax is not included, and availability varies by restaurant. This site is an
        independent reference guide, not affiliated with Taco Bell.
      </p>

      <RelatedGuides current="/us/meal-builder" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
