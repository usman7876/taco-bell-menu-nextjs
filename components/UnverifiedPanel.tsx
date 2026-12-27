import type { Nutrition } from "@/lib/data/menu";

/**
 * Grouped honesty panel (Stage 5, 2026-12-27): fields we could not confirm
 * from approved sources are listed once here instead of repeating
 * "Not verified" beside every missing value. Nothing is estimated to fill
 * a gap — a field appears here precisely because no verified value exists.
 */
export default function UnverifiedPanel({ fields }: { fields: string[] }) {
  if (fields.length === 0) return null;
  return (
    <section
      aria-labelledby="unverified-heading"
      className="mt-8 rounded-md border border-[#E9B44C] bg-[#FDF8F0] p-5"
    >
      <h2 id="unverified-heading" className="text-xl font-extrabold">
        Not verified yet
      </h2>
      <p className="mt-2 text-sm text-[#232323]">
        We could not confirm the following for this item from our approved
        sources, so they are not shown anywhere on this page rather than
        guessed:
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {fields.map((f) => (
          <li
            key={f}
            className="rounded-sm bg-white px-2.5 py-1 text-sm font-semibold text-[#7A5A00]"
          >
            {f}
          </li>
        ))}
      </ul>
    </section>
  );
}

const NUTRIENT_LABELS: { label: string; key: keyof Nutrition }[] = [
  { label: "Protein", key: "protein" },
  { label: "Total fat", key: "totalFat" },
  { label: "Saturated fat", key: "saturatedFat" },
  { label: "Carbohydrates", key: "carbohydrates" },
  { label: "Dietary fiber", key: "dietaryFiber" },
  { label: "Sugar", key: "sugar" },
  { label: "Sodium", key: "sodium" },
  { label: "Salt", key: "salt" },
];

/** Labels of nutrition values with no verified figure (value or range). */
export function missingNutritionLabels(
  nutrition: Nutrition,
  ranges?: Partial<Record<keyof Nutrition, string>>,
  saltInsteadOfSodium?: boolean,
): string[] {
  const usesSalt = saltInsteadOfSodium || nutrition.salt != null || ranges?.salt != null;
  return NUTRIENT_LABELS.filter((r) =>
    usesSalt ? r.key !== "sodium" : r.key !== "salt",
  )
    .filter((r) => nutrition[r.key] == null && !ranges?.[r.key])
    .map((r) => r.label);
}

/**
 * Remove duplicate FAQ questions (Stage 5): an item's hand-written extra
 * FAQs sometimes repeat a generated question with near-identical wording
 * ("How many calories are in the X?" vs "…in a X?", "How much does the X
 * cost?" vs "How much is a X?"). Dedupe is by search intent — one calorie
 * question, one price question, one vegetarian question, one customization
 * question and one allergen question per item — keeping the fuller answer
 * at the first occurrence's position. Questions with no known intent are
 * deduped only on exact wording, so distinct product questions survive.
 */
function faqIntent(question: string): string | null {
  const q = question.toLowerCase();
  if (/calorie|kcal/.test(q)) return "calories";
  if (/vegetarian|vegan/.test(q)) return "vegetarian";
  if (/customi[sz]/.test(q)) return "customize";
  if (/allergen|gluten|dairy|milk|egg|soy|wheat/.test(q)) return "allergens";
  if (/how much (does|is|are)|cost|price/.test(q)) return "price";
  return null;
}

export function dedupeFaqs<T extends { question: string; answer: string }>(
  faqs: T[],
): T[] {
  const norm = (q: string) => q.trim().toLowerCase().replace(/\s+/g, " ");
  const key = (f: T) => faqIntent(f.question) ?? `exact:${norm(f.question)}`;
  const best = new Map<string, number>();
  faqs.forEach((f, i) => {
    const k = key(f);
    const prev = best.get(k);
    if (prev === undefined || f.answer.length > faqs[prev].answer.length) {
      best.set(k, i);
    }
  });
  const keep = new Set(best.values());
  // Preserve first-occurrence order of each intent/exact question.
  const seen = new Set<string>();
  const ordered: T[] = [];
  faqs.forEach((f, i) => {
    const k = key(f);
    if (seen.has(k)) return;
    seen.add(k);
    ordered.push(faqs[best.get(k) ?? i]);
  });
  return ordered.filter((f) => keep.has(faqs.indexOf(f)));
}

/** Vegetarian badge — shown only where the data lists the item vegetarian. */
export function VegetarianBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#E4F2E4] px-2.5 py-1 text-sm font-bold text-[#1E6B1E]">
      <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-[#2E8B2E]" />
      Vegetarian
    </span>
  );
}
