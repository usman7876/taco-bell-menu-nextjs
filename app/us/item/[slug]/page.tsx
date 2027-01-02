import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MENU_ITEMS, CATEGORIES, canonicalSlug, getItemBySlug, getRelatedItems } from "@/lib/data/menu";
import { buildBreadcrumbJsonLd, buildMenuItemJsonLd, itemMetaDescription, pageMetadata } from "@/lib/seo";
import { calorieComparisons } from "@/lib/item-comparisons";
import { vsPairsForItem } from "@/lib/vs-pairs";
import { editorialFor } from "@/lib/editorial";
import EditorialBlock from "@/components/EditorialBlock";
import { caloriesLabel, formatDate, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import ItemCard from "@/components/ItemCard";
import ItemImage from "@/components/ItemImage";
import NutritionTable from "@/components/NutritionTable";
import { ReviewedBy } from "@/components/AuthorBox";
import AdSlot from "@/components/AdSlot";
import UnverifiedPanel, { VegetarianBadge, dedupeFaqs, missingNutritionLabels } from "@/components/UnverifiedPanel";
import RelatedGuides, { US_CATEGORY_GUIDES } from "@/components/RelatedGuides";
import { ADSENSE_SLOTS } from "@/lib/site";

export async function generateStaticParams() {
  return MENU_ITEMS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item) return {};
  // Product pages own "[Item name] Taco Bell price/calories" (see KEYWORD_MAP
  // in lib/seo.ts). Keep the title readable: very long names keep the
  // shorter form without "Taco Bell".
  // Two title fixes (Phase 6, 2026-11-26):
  //  - absoluteTitle: the layout would otherwise append "| Taco Bell Menu"
  //    to a title that already says "Taco Bell", repeating the brand and
  //    adding 16 wasted characters to every item title. The title phrase
  //    itself was also shortened from "Taco Bell Price, Calories &
  //    Nutrition" to "Taco Bell Price & Calories", so most item titles
  //    now fit the ~60 characters Google displays.
  //  - Cross-listed copies (the same dish listed under vegetarian-options
  //    or value-menu) used to share the home page's title and description
  //    exactly, so 12 pages had duplicate titles and descriptions. A copy
  //    now carries its category in brackets ("Cheesy Roll Up (Vegetarian)
  //    — ..."), so every page's title and description is unique. The
  //    copy's canonical still points at the home item page.
  const mainSlug = canonicalSlug(item);
  const mainEntry = mainSlug !== item.slug ? getItemBySlug(mainSlug) : undefined;
  const category = CATEGORIES.find((c) => c.slug === item.category);
  // Short category label for a cross-listed copy ("Vegetarian", not
  // "Vegetarian Options") — keeps the copy's title and description short.
  const copyLabel =
    item.category === "vegetarian-options"
      ? "Vegetarian"
      : item.category === "value-menu"
        ? "Value Menu"
        : category?.name;
  // CTR template (2026-12-15, from Search Console data): item pages rank
  // around position 8–10 with near-zero clicks, so the title now leads
  // with the two facts searchers want — the verified reference price and
  // calories — e.g. "Discovery Luxe Box: $9.00–$11.00, 1430–1710 cal —
  // Taco Bell". Only verified figures are used: a missing price or
  // calorie figure is simply left out (never estimated), and when the
  // name is too long for the figures to fit the ~60 characters Google
  // displays, the title falls back to the previous tiered suffixes,
  // dropping words from the suffix, never from the dish name. Prices are
  // reference ranges; the description and page keep the "vary by
  // location" labelling.
  const compactPrice =
    item.priceMin != null ? priceRangeLabel(item).replace(/ – /g, "–") : null;
  const compactCalories =
    item.calories != null
      ? `${item.calories} cal`
      : item.calorieRange && !item.calorieRange.startsWith("Not verified")
        ? // Keep "170 cal per taco" whole — dropping "per taco" would
          // misstate a party pack's calories; other ranges keep only
          // the "low–high cal" part, dropping trailing notes.
          (item.calorieRange.match(/^([\d,]+(?:\s*[–-]\s*[\d,]+)?\s*cal(?:\s+per\s+\w+)?)/)?.[1] ??
          null)
        : null;
  const figures = [compactPrice, compactCalories].filter(Boolean).join(", ");
  const titleWithSuffix = (name: string): string => {
    const candidates = [
      ...(figures ? [`${name}: ${figures} — Taco Bell`, `${name}: ${figures}`] : []),
      `${name} — Taco Bell Price & Calories`,
      `${name} — Price & Calories`,
    ];
    return candidates.find((c) => c.length <= 60) ?? `${name} — Taco Bell`;
  };
  const title =
    mainEntry && category
      ? titleWithSuffix(`${item.name} (${copyLabel})`)
      : titleWithSuffix(item.name);
  // Shared helper (lib/seo.ts) builds the metadata: the description is
  // generated from this item's own verified calories and price range, and
  // og:title is set to the same absolute title, so the shared-link title
  // always matches the page title.
  // Social preview image: the item's own illustration (same file the page
  // shows), never an official Taco Bell photo.
  // Canonical: veg-/value- cross-listed copies point at the home-category
  // item page (same dish, same prices and calories), so search engines
  // consolidate them. Only when the home entry actually exists — the three
  // value-menu-only dishes (Mini Taco Salad, Flamin' Hot Mini Taco Salad,
  // Beefy Potato Loaded Griller) have no home entry, so they keep a
  // self-canonical. The copy pages stay live with their own content.
  return pageMetadata({
    title,
    absoluteTitle: title,
    description: itemMetaDescription(item, mainEntry ? copyLabel : undefined),
    path: `/us/item/${item.slug}`,
    image: `/images/items/${canonicalSlug(item)}.jpg`,
    ...(mainEntry ? { canonicalPath: `/us/item/${mainSlug}` } : {}),
  });
}

export default async function ItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item) notFound();
  const category = CATEGORIES.find((c) => c.slug === item.category);
  const related = getRelatedItems(item, 6);
  // Similar / lower-calorie dishes, computed from the site's own verified
  // calorie data (see lib/item-comparisons.ts). No hand-written content.
  const comparison = calorieComparisons(item);
  // Original editorial notes, shown only when this dish is in the top 20
  // of the best-value ranking (most calories per dollar — see
  // lib/editorial.ts). The value figure is computed from the data.
  const editorial = editorialFor(item);

  // BreadcrumbList matching the visible trail: Home > Full Menu >
  // Category > Item. Uses the shared helper so position numbers stay
  // sequential (the old inline version numbered the item "4" even when
  // there was no category step, leaving a gap at 3).
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/us" },
    { name: "Full Menu", path: "/us/menu" },
    ...(category ? [{ name: category.name, path: `/us/menu/${category.slug}` }] : []),
    { name: item.name, path: `/us/item/${item.slug}` },
  ]);
  // MenuItem structured data on every item page; nutrition node only
  // where verified (lib/seo.ts buildMenuItemJsonLd). No Offer schema.
  const menuItemJsonLd = buildMenuItemJsonLd(item);
  // FAQ generated from this item's own verified fields — nothing invented.
  const itemFaq = dedupeFaqs([
    {
      question: `Is the ${item.name} vegetarian?`,
      answer: item.vegetarian
        ? `Yes — the ${item.name} is listed as vegetarian.`
        : `No — the ${item.name} is not listed as vegetarian.`,
    },
    ...(item.calories != null
      ? [
          {
            question: `How many calories are in the ${item.name}?`,
            answer: `The ${item.name} has ${item.calories} calories${item.servingInfo ? ` per serving (${item.servingInfo})` : ""}.`,
          },
        ]
      : item.calorieRange && !item.calorieRange.startsWith("Not verified")
        ? [
            {
              // Range-only items (combos, boxes, party packs, some
              // Freezes) publish calories as a range, not one figure —
              // answer with that verified range instead of omitting the
              // calorie question. Past tense when the item was not on
              // the official menu at the 1 January 2027 check.
              question:
                item.onOfficialMenu === false
                  ? `How many calories were in the ${item.name}?`
                  : `How many calories are in the ${item.name}?`,
              answer:
                item.onOfficialMenu === false
                  ? `The ${item.name} was listed at ${item.calorieRange}. It was not on the official menu when checked on 1 January 2027 and is kept here for reference.`
                  : `The ${item.name} lists ${item.calorieRange}. The exact figure depends on the size, contents or drink chosen, as shown on this page.`,
            },
          ]
        : []),
    // Protein FAQ (2027-01-01 audit): a top search question, answered
    // only where the protein figure is verified on this page.
    ...(item.nutrition.protein != null
      ? [
          {
            question: `How much protein is in the ${item.name}?`,
            answer: `The ${item.name} has ${item.nutrition.protein} g of protein${item.servingInfo ? ` per serving (${item.servingInfo})` : ""}.`,
          },
        ]
      : []),
    {
      // Past tense for items not on the official menu at the
      // 1 January 2027 check: their price is a last-listed reference
      // range, not a price anyone can pay today.
      question:
        item.onOfficialMenu === false
          ? `How much did the ${item.name} cost?`
          : `How much does the ${item.name} cost?`,
      answer:
        item.onOfficialMenu === false
          ? item.priceMin != null
            ? `It was last listed at a reference price range of ${priceRangeLabel(item)}, and prices varied by location. It was not on the official menu when checked on 1 January 2027, so that price is kept here for reference only.`
            : `No verified price is available for the ${item.name}. It was not on the official menu when checked on 1 January 2027 and is kept here for reference.`
          : item.priceMin != null
            ? `The reference price range is ${priceRangeLabel(item)}. Prices vary by location.`
            : `No verified price is available for the ${item.name} yet. Prices vary by location.`,
    },
    ...(item.customization.length > 0
      ? [
          {
            question: `Can I customize the ${item.name}?`,
            answer: `Yes — common customizations include: ${item.customization.join(", ")}.`,
          },
        ]
      : []),
    // Extra FAQs from the data file (e.g. the exact questions people type
    // into Google for this dish). Shown here and in the FAQPage JSON-LD.
    ...(item.extraFaqs ?? []),
  ]);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: itemFaq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const vegLabel = item.vegetarian ? "Yes" : "No";
  // Cross-listed copy (veg-/value-): the H1 carries the same qualifier
  // as the title (2027-01-01 audit) so the heading matches the page's
  // intent instead of duplicating the home dish page's H1 exactly.
  const mainSlug = canonicalSlug(item);
  const isCopy = mainSlug !== item.slug && getItemBySlug(mainSlug) !== undefined;
  const copyLabel =
    item.category === "vegetarian-options"
      ? "Vegetarian"
      : item.category === "value-menu"
        ? "Value Menu"
        : category?.name;
  // Answer-first summary (2027-01-01 audit): one direct-answer sentence
  // under the description, built only from this item's verified fields
  // already shown in the fact box below — nothing new is claimed.
  const quickParts: string[] = [];
  if (item.priceMin != null) {
    quickParts.push(
      `costs ${priceRangeLabel(item)} (reference price range; prices vary by location)`,
    );
  }
  const calorieText =
    item.calories != null
      ? `${item.calories} calories`
      : item.calorieRange && !item.calorieRange.startsWith("Not verified")
        ? item.calorieRange
        : null;
  if (calorieText) {
    quickParts.push(
      `has ${calorieText}${item.nutrition.protein != null ? ` and ${item.nutrition.protein} g of protein` : ""}`,
    );
  } else if (item.nutrition.protein != null) {
    quickParts.push(`has ${item.nutrition.protein} g of protein`);
  }
  if (item.vegetarian) quickParts.push("is listed as vegetarian");
  const quickAnswer =
    item.priceMin != null || calorieText
      ? `Quick answer: the ${item.name} ${quickParts.join(", ").replace(/, ([^,]*)$/, " and $1")}.`
      : null;
  // Grouped honesty panel: every unconfirmed field listed once (Stage 5).
  const unverifiedFields: string[] = [
    ...(item.priceMin == null ? ["Reference price"] : []),
    ...(item.calories == null && !(item.calorieRange && !item.calorieRange.startsWith("Not verified")) ? ["Calories"] : []),
    ...(!item.servingInfo ? ["Serving size"] : []),
    ...(!item.availability ? ["Availability"] : []),
    ...(item.ingredients.length === 0 ? ["Ingredients"] : []),
    ...(item.allergens.length === 0 && !item.nutritionSourceUrl ? ["Allergens"] : []),
    ...(item.customization.length === 0 ? ["Customization options"] : []),
    ...missingNutritionLabels(item.nutrition),
  ];

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuItemJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/us" },
          { label: "Full Menu", href: "/us/menu" },
          ...(category ? [{ label: category.name, href: `/us/menu/${category.slug}` }] : []),
          { label: item.name },
        ]}
      />

      <div className="grid gap-8 md:grid-cols-[320px_1fr]">
        <div>
          <ItemImage item={item} large eager />
          <p className="mt-3 text-xs text-[#6B6259]">
            Original AI-generated illustration — not an official Taco Bell photo.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#A64D1B]">
            {category ? (
              <Link href={`/us/menu/${category.slug}`} className="hover:underline">{category.name}</Link>
            ) : (
              item.category
            )}
          </p>
          <h1 className="mt-1 text-4xl font-extrabold leading-tight">
            {isCopy && copyLabel ? `${item.name} (${copyLabel})` : item.name}
          </h1>
          {item.vegetarian ? (
            <p className="mt-3"><VegetarianBadge /></p>
          ) : null}
          <p className="mt-3 max-w-3xl text-[#232323]">{item.description}</p>
          {quickAnswer ? (
            <p className="mt-2 max-w-3xl font-semibold text-[#232323]">{quickAnswer}</p>
          ) : null}
          {item.onOfficialMenu === false ? (
            <p className="mt-4 rounded-md border border-[#E9B44C] bg-[#FDF8F0] p-3 text-sm font-semibold text-[#7A5A00]">
              Not on the current official menu — we checked tacobell.com on 1
              January 2027 and this item was not listed. It is kept here for
              reference.
            </p>
          ) : null}

          <dl className="mt-6 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 rounded-md border border-[#E7DED2] bg-white p-5 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-semibold text-[#6B6259]">Reference price range</dt>
              <dd className="mt-0.5 font-bold">{item.priceMin != null ? priceRangeLabel(item) : "—"}</dd>
              <dd className="text-xs text-[#6B6259]">{item.priceNote ?? "Varies by location"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#6B6259]">Calories</dt>
              <dd className="mt-0.5 font-bold">{item.calories != null || (item.calorieRange && !item.calorieRange.startsWith("Not verified")) ? caloriesLabel(item) : "—"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#6B6259]">Serving</dt>
              <dd className="mt-0.5 font-bold">{item.servingInfo ?? "—"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#6B6259]">Vegetarian</dt>
              <dd className="mt-0.5 font-bold">{vegLabel}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#6B6259]">Availability</dt>
              <dd className="mt-0.5 font-bold">{item.availability || "—"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#6B6259]">Last verified</dt>
              <dd className="mt-0.5 font-bold">{formatDate(item.verificationDate)}</dd>
            </div>
          </dl>
          {item.isLimitedTime ? (
            <p className="mt-4 inline-block rounded-sm bg-[#E9B44C]/30 px-3 py-1 text-sm font-bold text-[#7A5A00]">
              Limited-time offer — availability may end without notice.
            </p>
          ) : null}
        </div>
      </div>

      {editorial ? <EditorialBlock block={editorial} /> : null}

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="ingredients-heading" className="rounded-md border border-[#E7DED2] bg-white p-5">
          <h2 id="ingredients-heading" className="text-xl font-extrabold">Ingredients</h2>
          {item.ingredients.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#232323]">
              {item.ingredients.map((ing) => (
                <li key={ing}>{ing}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-[#6B6259]">No verified list yet — see the panel below.</p>
          )}
        </section>

        {item.allergens.length > 0 ? (
          <section aria-labelledby="allergens-heading" className="rounded-md border border-[#E7DED2] bg-white p-5">
            <h2 id="allergens-heading" className="text-xl font-extrabold">Allergens</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {item.allergens.map((a) => (
                <li key={a} className="rounded-sm bg-[#F3EEFB] px-2.5 py-1 text-sm font-semibold text-[#5E2B97]">
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-[#6B6259]">
              Allergen information is indicative only. If you have an allergy, confirm with the restaurant before ordering.
            </p>
          </section>
        ) : item.nutritionSourceUrl ? (
          <section aria-labelledby="allergens-heading" className="rounded-md border border-[#E7DED2] bg-white p-5">
            <h2 id="allergens-heading" className="text-xl font-extrabold">Allergens</h2>
            <p className="mt-3 text-sm text-[#232323]">
              None of the 11 allergens Taco Bell’s tool covers are in this item’s ingredients.
            </p>
            <p className="mt-3 text-xs text-[#6B6259]">
              Allergen information is indicative only. Cross-contact can still happen — if you have an allergy, confirm with the restaurant before ordering.
            </p>
          </section>
        ) : null}
      </div>

      {item.allergens.length === 0 && !item.nutritionSourceUrl ? (
        <section aria-labelledby="allergens-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
          <h2 id="allergens-heading" className="text-xl font-extrabold">Allergens</h2>
          <p className="mt-3 text-sm text-[#6B6259]">
            Not confirmed in our sources for this item (listed in the panel below) — if you have an allergy, confirm with the restaurant before ordering.
          </p>
        </section>
      ) : null}

      {item.contents && item.contents.length > 0 ? (
        <section aria-labelledby="contents-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
          <h2 id="contents-heading" className="text-xl font-extrabold">What&apos;s inside</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#232323]">
            {item.contents.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          {item.category === "combos" ? (
            <p className="mt-3 text-xs text-[#6B6259]">
              Combos also include a side and a medium drink — choose them at the restaurant.
            </p>
          ) : null}
          <p className="mt-3 text-xs text-[#6B6259]">
            Contents as listed on tacobell.com, {formatDate(item.verificationDate)}.
          </p>
        </section>
      ) : null}

      <section aria-labelledby="nutrition-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="nutrition-heading" className="text-xl font-extrabold">Nutrition facts</h2>
        <div className="mt-3 max-w-2xl">
          <NutritionTable nutrition={item.nutrition} serving={item.servingInfo} calories={item.calories} hideMissing />
        </div>
        <p className="mt-3 text-xs text-[#6B6259]">
          Nutrition values are as published by the source; values we could not confirm are listed in the panel below, never estimated.
        </p>
      </section>

      <section aria-labelledby="compare-calories-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="compare-calories-heading" className="text-xl font-extrabold">Similar items and lower-calorie alternatives</h2>
        {comparison.itemCalories != null ? (
          <>
            <h3 className="mt-4 font-bold">Similar items</h3>
            {comparison.similar.length > 0 ? (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#232323]">
                {comparison.similar.map((similarItem) => (
                  <li key={similarItem.slug}>
                    <Link href={`/us/item/${similarItem.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                      {similarItem.name}
                    </Link>{" "}
                    — {caloriesLabel(similarItem)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-[#6B6259]">No other dishes in this category have verified calories.</p>
            )}
            <h3 className="mt-4 font-bold">Lower-calorie alternatives</h3>
            {comparison.lowerCalorie.length > 0 ? (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#232323]">
                {comparison.lowerCalorie.map((lowerItem) => (
                  <li key={lowerItem.slug}>
                    <Link href={`/us/item/${lowerItem.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                      {lowerItem.name}
                    </Link>{" "}
                    — {caloriesLabel(lowerItem)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-[#6B6259]">No lower-calorie option in this category with verified calories.</p>
            )}
          </>
        ) : (
          <p className="mt-3 text-sm text-[#6B6259]">
            This item has no single verified calorie value, so similar and lower-calorie items cannot be worked out from the published data.
          </p>
        )}
        <p className="mt-4 text-xs text-[#6B6259]">
          Taco Bell does not publish how much each customization changes the calories for this item.
        </p>
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="customisation-heading" className="rounded-md border border-[#E7DED2] bg-white p-5">
          <h2 id="customisation-heading" className="text-xl font-extrabold">Customization</h2>
          {item.customization.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#232323]">
              {item.customization.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-[#6B6259]">No verified options yet — see the panel below.</p>
          )}
          <p className="mt-3 text-sm">
            <Link href="/us/customise" className="font-semibold text-[#5E2B97] hover:underline">
              How customizing works at Taco Bell
            </Link>
          </p>
        </section>

        <section aria-labelledby="sources-heading" className="rounded-md border border-[#E7DED2] bg-white p-5">
          <h2 id="sources-heading" className="text-xl font-extrabold">Sources &amp; verification</h2>
          <p className="mt-3 text-sm text-[#6B6259]">
            Last verified: <span className="font-semibold text-[#1F1B24]">{formatDate(item.verificationDate)}</span>
            {" "}· Source type: <span className="font-semibold text-[#1F1B24]">{item.sourceType === "official" ? "Official Taco Bell" : "Secondary source"}</span>
          </p>
          <p className="mt-3 text-sm">
            <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5E2B97] hover:underline">
              View source ↗
            </a>
          </p>
          {item.nutritionSourceUrl ? (
            <p className="mt-3 text-sm text-[#6B6259]">
              Nutrition &amp; allergens: Taco Bell nutrition table (Nutritionix), verified{" "}
              <span className="font-semibold text-[#1F1B24]">{formatDate(item.nutritionVerificationDate)}</span>
              {" · "}
              <a href={item.nutritionSourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5E2B97] hover:underline">
                View nutrition source ↗
              </a>
            </p>
          ) : null}
          <div className="mt-4 border-t border-[#E7DED2] pt-3">
            <ReviewedBy />
          </div>
        </section>
      </div>

      <UnverifiedPanel fields={unverifiedFields} />

      <section aria-labelledby="faq-heading" className="mt-8">
        <h2 id="faq-heading" className="text-xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-4 space-y-4">
          {itemFaq.map((f) => (
            <div key={f.question}>
              <h3 className="text-lg font-bold">{f.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AdSense slot (item page) — one slot only, after the main content
          (nutrition, allergens, customization, sources, FAQ) and before
          the "Related items" section. Not above the heading, not sticky.
          Renders nothing visible until a publisher ID and slot ID are
          configured; see ADSENSE.md. */}
      <AdSlot slotId={ADSENSE_SLOTS.item} className="mt-8" />

      {vsPairsForItem(canonicalSlug(item)).length > 0 ? (
        <section aria-labelledby="compare-heading" className="mt-12">
          <h2 id="compare-heading" className="text-2xl font-extrabold">
            Compare {item.name} with…
          </h2>
          <ul className="mt-4 space-y-2">
            {vsPairsForItem(canonicalSlug(item)).map((p) => (
              <li key={p.pair}>
                <Link
                  href={`/us/compare/${p.pair}`}
                  className="font-semibold text-[#5E2B97] hover:underline"
                >
                  {p.itemA.name} vs {p.itemB.name} — price, calories &amp; nutrition compared
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="mt-12">
          <h2 id="related-heading" className="text-2xl font-extrabold">Related items</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <ItemCard key={r.slug} item={r} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Category-relevant guides (2027-01-01 audit): item pages linked
          to no guides at all, leaving guide pages dependent on the hub
          and category pages for inlinks. */}
      <RelatedGuides
        current={`/us/item/${item.slug}`}
        hrefs={US_CATEGORY_GUIDES[item.category]}
        heading="Guides for this dish"
      />
    </div>
  );
}
