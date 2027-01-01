import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UK_CATEGORIES, UK_MENU_ITEMS, getUKItemBySlug, getUKRelatedItems, ukCanonicalSlug, ukItemPageSlug } from "@/lib/data/menu-uk";
import type { UKMenuItem } from "@/lib/data/menu-uk";
import { buildBreadcrumbJsonLd, buildUKMenuItemJsonLd, ukItemMetaDescription, pageMetadata } from "@/lib/seo";
import { caloriesLabel, formatDateGB, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import UkItemCard from "@/components/UkItemCard";
import UkPriceNote from "@/components/UkPriceNote";
import NutritionTable from "@/components/NutritionTable";
import { ReviewedBy } from "@/components/AuthorBox";
import UnverifiedPanel, { VegetarianBadge, dedupeFaqs, missingNutritionLabels } from "@/components/UnverifiedPanel";
import RelatedGuides, { UK_CATEGORY_GUIDES } from "@/components/RelatedGuides";

export async function generateStaticParams() {
  return UK_MENU_ITEMS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getUKItemBySlug(slug);
  if (!item) return {};
  // UK item titles carry "UK" ("Taco Bell UK Price & Calories") so they
  // never duplicate the US item pages' titles — several dishes share a
  // name across the two countries.
  // Cross-listed copies (the same dish listed under fan-favourites,
  // vegetarian-cravings or value-menu) carry their category in brackets,
  // so every page's title and description is unique. The copy's canonical
  // still points at the home item page.
  const mainSlug = ukCanonicalSlug(item);
  const mainEntry = mainSlug !== item.slug ? getUKItemBySlug(mainSlug) : undefined;
  const category = UK_CATEGORIES.find((c) => c.slug === item.category);
  const copyLabel =
    item.category === "fan-favourites"
      ? "Fan Favourite"
      : item.category === "vegetarian-cravings"
        ? "Vegetarian"
        : item.category === "value-menu"
          ? "Value Menu"
          : category?.name;
  // Tiered suffix (2026-12-13 audit), same approach as the US item
  // template: shrink the suffix phrase, never the dish name, so the
  // rendered title fits the ~60 characters Google displays where
  // possible. "UK" stays in every tier so UK titles never duplicate
  // the US item pages for dishes that share a name.
  const titleWithSuffix = (name: string): string =>
    `${name} — Taco Bell UK Price & Calories`.length <= 60
      ? `${name} — Taco Bell UK Price & Calories`
      : `${name} — UK Price & Calories`.length <= 60
        ? `${name} — UK Price & Calories`
        : `${name} — Taco Bell UK`.length <= 60
          ? `${name} — Taco Bell UK`
          : `${name} (UK)`;
  const title =
    mainEntry && category
      ? titleWithSuffix(`${item.name} (${copyLabel})`)
      : titleWithSuffix(item.name);
  // Canonical: fan-/veg-/value- cross-listed copies point at the
  // home-category item page (same dish, same prices and calories), so
  // search engines consolidate them. Only when the home entry actually
  // exists — it always does for UK cross-listings.
  return pageMetadata({
    title,
    absoluteTitle: title,
    description: ukItemMetaDescription(item, mainEntry ? copyLabel : undefined),
    path: `/uk/item/${item.slug}`,
    locale: "en_GB",
    ...(mainEntry ? { canonicalPath: `/uk/item/${mainSlug}` } : {}),
  });
}

/** Single calorie figure, or the low end of a published range ("132–174 kcal" → 132). */
function calorieValue(item: UKMenuItem): number | null {
  if (item.calories != null) return item.calories;
  const match = item.calorieRange?.match(/^([\d,]+)/);
  return match ? parseInt(match[1].replace(/,/g, ""), 10) : null;
}

export default async function UkItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getUKItemBySlug(slug);
  if (!item) notFound();
  const category = UK_CATEGORIES.find((c) => c.slug === item.category);
  const related = getUKRelatedItems(item, 8);
  // Similar / lower-calorie dishes, computed from the site's own verified
  // UK calorie data. No hand-written content.
  const itemCalories = calorieValue(item);
  const peers = UK_MENU_ITEMS.filter(
    (i) => i.category === item.category && ukCanonicalSlug(i) !== ukCanonicalSlug(item) && calorieValue(i) != null,
  );
  // One entry per dish: a cross-listed copy of a peer must not appear twice.
  const dedupePeers = (list: UKMenuItem[]): UKMenuItem[] => {
    const seen = new Set<string>();
    return list.filter((i) => {
      const key = ukCanonicalSlug(i);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };
  const similar = dedupePeers(peers).slice(0, 3);
  const lowerCalorie = dedupePeers(peers.filter((p) => (calorieValue(p) ?? Infinity) < (itemCalories ?? Infinity))).slice(0, 3);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/uk" },
    { name: "Full Menu", path: "/uk/menu" },
    ...(category ? [{ name: category.name, path: `/uk/menu/${category.slug}` }] : []),
    { name: item.name, path: `/uk/item/${item.slug}` },
  ]);
  // MenuItem structured data on every item page; nutrition node only
  // where verified (lib/seo.ts buildUKMenuItemJsonLd). No Offer schema.
  const menuItemJsonLd = buildUKMenuItemJsonLd(item);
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
            answer: `The ${item.name} has ${item.calories} kcal${item.servingInfo ? ` per serving (${item.servingInfo})` : ""}.`,
          },
        ]
      : item.calorieRange
        ? [
            {
              question: `How many calories are in the ${item.name}?`,
              answer: `It depends on the filling or size: ${item.calorieRange}.`,
            },
          ]
        : []),
    // Protein FAQ (2027-01-01 audit): answered only where the protein
    // figure is verified on this page.
    ...(item.nutrition.protein != null
      ? [
          {
            question: `How much protein is in the ${item.name}?`,
            answer: `The ${item.name} has ${item.nutrition.protein} g of protein${item.servingInfo ? ` per serving (${item.servingInfo})` : ""}.`,
          },
        ]
      : []),
    {
      question: `How much does the ${item.name} cost?`,
      // Most items carry the standard Just Eat delivery note, so the
      // answer says "delivery reference price". The Crunchwrap Supreme
      // Bundle for 2 carries its own note (£12.00 via the Taco Bell
      // app) — for that item the answer quotes the note itself instead
      // of calling it a delivery reference price.
      answer:
        item.priceMin != null
          ? item.priceNote && !item.priceNote.startsWith("Delivery reference price")
            ? item.priceNote
            : `The delivery reference price is ${priceRangeLabel(item)}. Prices vary by location and are higher than in-store.`
          : `No delivery reference price is available for the ${item.name} yet. Check the Taco Bell app or in store.`,
    },
    ...(item.customization.length > 0
      ? [
          {
            question: `Can I customise the ${item.name}?`,
            answer: `Yes — common customisations include: ${item.customization.join(", ")}.`,
          },
        ]
      : []),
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
  // Cross-listed copy (fan-/veg-/value-): the H1 carries the same
  // qualifier as the title (2027-01-01 audit) so the heading matches
  // the page's intent instead of duplicating the home dish page's H1.
  const mainSlug = ukCanonicalSlug(item);
  const isCopy = mainSlug !== item.slug && getUKItemBySlug(mainSlug) !== undefined;
  const copyLabel =
    item.category === "fan-favourites"
      ? "Fan Favourite"
      : item.category === "vegetarian-cravings"
        ? "Vegetarian"
        : item.category === "value-menu"
          ? "Value Menu"
          : category?.name;
  // Answer-first summary (2027-01-01 audit): one direct-answer sentence
  // under the description, built only from verified fields already
  // shown in the fact box below. The price clause is used only for the
  // standard Just Eat delivery reference note; an item with its own
  // price note keeps that note in the fact box instead.
  const quickParts: string[] = [];
  const standardPriceNote =
    !item.priceNote || item.priceNote.startsWith("Delivery reference price");
  if (item.priceMin != null && standardPriceNote) {
    quickParts.push(
      `has a delivery reference price of ${priceRangeLabel(item)} (Just Eat delivery reference; prices vary by location and are higher than in-store)`,
    );
  }
  const calorieText =
    item.calories != null
      ? `${item.calories} kcal`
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
    quickParts.length > 0 && (calorieText || (item.priceMin != null && standardPriceNote))
      ? `Quick answer: the ${item.name} ${quickParts.join(", ").replace(/, ([^,]*)$/, " and $1")}.`
      : null;
  // Grouped honesty panel: every unconfirmed field listed once (Stage 5).
  const unverifiedFields: string[] = [
    ...(item.priceMin == null ? ["Delivery reference price"] : []),
    ...(item.calories == null && !(item.calorieRange && !item.calorieRange.startsWith("Not verified")) ? ["Calories"] : []),
    ...(!item.servingInfo ? ["Serving size"] : []),
    ...(!item.availability ? ["Availability"] : []),
    ...(item.ingredients.length === 0 ? ["Ingredients"] : []),
    ...(!item.allergensVerified ? ["Allergens"] : []),
    ...(item.customization.length === 0 ? ["Customisation options"] : []),
    ...missingNutritionLabels(item.nutrition, item.nutritionRanges, true),
  ];
  const initial = item.name.trim().charAt(0).toUpperCase() || "T";

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuItemJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/uk" },
          { label: "Full Menu", href: "/uk/menu" },
          ...(category ? [{ label: category.name, href: `/uk/menu/${category.slug}` }] : []),
          { label: item.name },
        ]}
      />

      <div className="grid gap-8 md:grid-cols-[320px_1fr]">
        <div>
          <div
            role="img"
            aria-label={`No photo available for ${item.name}`}
            className="flex aspect-[4/3] w-full items-center justify-center rounded-md bg-[#F3EEFB] text-7xl font-extrabold text-[#5E2B97]"
          >
            <span aria-hidden="true">{initial}</span>
          </div>
          <p className="mt-3 text-xs text-[#6B6259]">
            No photo of the {item.name} — Taco Bell UK publishes no menu photos, and this site
            has no illustration for this dish.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#A64D1B]">
            {category ? (
              <Link href={`/uk/menu/${category.slug}`} className="hover:underline">{category.name}</Link>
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
              Not on the current official UK menu — we checked tacobell.co.uk on{" "}
              {formatDateGB(item.verificationDate)} and this item was not listed. It is kept here
              for reference.
            </p>
          ) : null}

          <dl className="mt-6 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 rounded-md border border-[#E7DED2] bg-white p-5 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-semibold text-[#6B6259]">Delivery reference price</dt>
              <dd className="mt-0.5 font-bold">{item.priceMin != null ? priceRangeLabel(item) : "—"}</dd>
              {/* The item's own priceNote, verbatim — never overwritten.
                  Most items carry the standard Just Eat delivery note; the
                  Crunchwrap Supreme Bundle for 2 carries its own note
                  (£12.00 via the Taco Bell app). */}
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
              <dd className="mt-0.5 font-bold">{formatDateGB(item.verificationDate)}</dd>
            </div>
          </dl>
          {item.isNew ? (
            <p className="mt-4 inline-block rounded-sm bg-[#E9B44C]/30 px-3 py-1 text-sm font-bold text-[#7A5A00]">
              New — marked new on the official UK menu.
            </p>
          ) : null}
          {item.isLimitedTime ? (
            <p className="mt-4 inline-block rounded-sm bg-[#E9B44C]/30 px-3 py-1 text-sm font-bold text-[#7A5A00]">
              Limited-time offer — availability may end without notice.
            </p>
          ) : null}
        </div>
      </div>

      <UkPriceNote />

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

        <section aria-labelledby="allergens-heading" className="rounded-md border border-[#E7DED2] bg-white p-5">
          <h2 id="allergens-heading" className="text-xl font-extrabold">Allergens</h2>
          {item.allergensVerified ? (
            <>
              <p className="mt-3 text-sm text-[#232323]">
                {item.allergens.length > 0 ? (
                  <>
                    Contains: <strong>{item.allergens.join(", ")}</strong>
                    {item.allergensMayContain && item.allergensMayContain.length > 0
                      ? <> · May contain: <strong>{item.allergensMayContain.join(", ")}</strong></>
                      : null}{" "}
                    — from Taco Bell UK&apos;s official ingredient statements, checked 15
                    December 2026.
                  </>
                ) : (
                  <>
                    No allergens are declared for this item in Taco Bell UK&apos;s official
                    ingredient statements, checked 15 December 2026.
                  </>
                )}
              </p>
              <p className="mt-2 text-xs text-[#6B6259]">
                Dishes are prepared in kitchens that handle milk, egg, cereals containing
                gluten, soy, mustard, celery, sulphites and other allergens, so cross-contact
                is possible and no dish can be guaranteed free from any allergen. If you have
                an allergy, confirm with the restaurant before ordering.
              </p>
            </>
          ) : (
            <p className="mt-3 text-sm text-[#6B6259]">
              Not confirmed yet for this item (listed in the panel below). If you have an allergy, confirm
              with the restaurant before ordering.
            </p>
          )}
        </section>
      </div>

      {item.contents && item.contents.length > 0 ? (
        <section aria-labelledby="contents-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
          <h2 id="contents-heading" className="text-xl font-extrabold">What&apos;s inside</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#232323]">
            {item.contents.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-[#6B6259]">
            Contents as listed on {item.sourceType === "official" ? "tacobell.co.uk" : "the Just Eat menu"}, {formatDateGB(item.verificationDate)}.
          </p>
        </section>
      ) : null}

      <section aria-labelledby="nutrition-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="nutrition-heading" className="text-xl font-extrabold">Nutrition facts</h2>
        <div className="mt-3 max-w-2xl">
          <NutritionTable
            nutrition={item.nutrition}
            serving={item.servingInfo}
            calories={item.calories}
            calorieRange={item.calorieRange}
            ranges={item.nutritionRanges}
            saltInsteadOfSodium
            hideMissing
          />
        </div>
        <p className="mt-3 text-xs text-[#6B6259]">
          From Taco Bell UK&apos;s official nutrition table (Nutritionix), checked 15 December
          2026. Salt is shown in grams, as published in the UK. Where a dish varies by filling,
          side or size, ranges cover every published variant. Values the official table does
          not give — or that look like errors in it — are listed in the panel below and are
          never invented.
        </p>
      </section>

      <section aria-labelledby="compare-calories-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="compare-calories-heading" className="text-xl font-extrabold">Similar items and lower-calorie alternatives</h2>
        {itemCalories != null ? (
          <>
            <h3 className="mt-4 font-bold">Similar items</h3>
            {similar.length > 0 ? (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#232323]">
                {similar.map((similarItem) => (
                  <li key={similarItem.slug}>
                    <Link href={`/uk/item/${ukItemPageSlug(similarItem)}`} className="font-semibold text-[#5E2B97] hover:underline">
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
            {lowerCalorie.length > 0 ? (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#232323]">
                {lowerCalorie.map((lowerItem) => (
                  <li key={lowerItem.slug}>
                    <Link href={`/uk/item/${ukItemPageSlug(lowerItem)}`} className="font-semibold text-[#5E2B97] hover:underline">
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
          Taco Bell does not publish how much each customisation changes the calories for this item.
        </p>
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="customisation-heading" className="rounded-md border border-[#E7DED2] bg-white p-5">
          <h2 id="customisation-heading" className="text-xl font-extrabold">Customisation</h2>
          {item.customization.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#232323]">
              {item.customization.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-[#6B6259]">No verified options yet — see the panel below.</p>
          )}
        </section>

        <section aria-labelledby="sources-heading" className="rounded-md border border-[#E7DED2] bg-white p-5">
          <h2 id="sources-heading" className="text-xl font-extrabold">Sources &amp; verification</h2>
          <p className="mt-3 text-sm text-[#6B6259]">
            Last verified: <span className="font-semibold text-[#1F1B24]">{formatDateGB(item.verificationDate)}</span>
            {" "}· Source type: <span className="font-semibold text-[#1F1B24]">{item.sourceType === "official" ? "Official Taco Bell UK" : "Secondary source"}</span>
          </p>
          <p className="mt-3 text-sm">
            <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5E2B97] hover:underline">
              View source ↗
            </a>
          </p>
          {item.nutritionSourceUrl ? (
            <p className="mt-3 text-sm text-[#6B6259]">
              Nutrition &amp; allergens: Taco Bell UK official nutrition table and ingredient
              statements (Nutritionix), verified{" "}
              <span className="font-semibold text-[#1F1B24]">{formatDateGB(item.nutritionVerificationDate)}</span>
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

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="mt-12">
          <h2 id="related-heading" className="text-2xl font-extrabold">Related items</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <UkItemCard key={r.slug} item={r} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Category-relevant UK guides (2027-01-01 audit): item pages
          linked to no guides at all. */}
      <RelatedGuides
        current={`/uk/item/${item.slug}`}
        hrefs={UK_CATEGORY_GUIDES[item.category]}
        heading="UK guides for this dish"
      />
    </div>
  );
}
