import type { Nutrition } from "@/lib/data/menu";

const ROWS: { label: string; key: keyof Nutrition; unit: string }[] = [
  { label: "Protein", key: "protein", unit: "g" },
  { label: "Total fat", key: "totalFat", unit: "g" },
  { label: "Saturated fat", key: "saturatedFat", unit: "g" },
  { label: "Carbohydrates", key: "carbohydrates", unit: "g" },
  { label: "Dietary fiber", key: "dietaryFiber", unit: "g" },
  { label: "Sugar", key: "sugar", unit: "g" },
  { label: "Sodium", key: "sodium", unit: "mg" },
  { label: "Salt", key: "salt", unit: "g" },
];

/** Full nutrition table. Any value that is null/empty shows "Not verified" — never invented.
 * UK items publish salt in grams (official UK convention) instead of sodium;
 * variant items (filling/size) publish per-nutrient ranges. */
export default function NutritionTable({
  nutrition,
  serving,
  calories,
  calorieRange,
  ranges,
  saltInsteadOfSodium,
  hideMissing,
}: {
  nutrition: Nutrition | null;
  serving: string | null;
  calories: number | null;
  calorieRange?: string | null;
  ranges?: Partial<Record<keyof Nutrition, string>>;
  /** UK pages: always show Salt (g), never Sodium (mg). */
  saltInsteadOfSodium?: boolean;
  /** Item pages: omit unconfirmed rows; they are listed once in the
   * grouped "Not verified yet" panel instead of repeated per row. */
  hideMissing?: boolean;
}) {
  const usesSalt = saltInsteadOfSodium || nutrition?.salt != null || ranges?.salt != null;
  const rows = ROWS.filter((row) =>
    usesSalt ? row.key !== "sodium" : row.key !== "salt",
  ).filter(
    (row) => !hideMissing || nutrition?.[row.key] != null || ranges?.[row.key],
  );
  const showServing = !hideMissing || serving != null;
  const showCalories = !hideMissing || calories != null || calorieRange != null;
  if (hideMissing && !showServing && !showCalories && rows.length === 0) {
    return (
      <p className="text-sm text-[#6B6259]">
        No verified nutrition values are published for this item — see the
        panel below.
      </p>
    );
  }
  const cell = (key: keyof Nutrition, unit: string): string => {
    if (ranges?.[key]) return ranges[key] as string;
    const v = nutrition?.[key];
    return v == null ? "Not verified" : `${v} ${unit}`;
  };
  return (
    <table className="w-full text-sm">
      <caption className="sr-only">Nutrition facts</caption>
      <tbody>
        {showServing ? (
        <tr className="border-b border-[#E7DED2]">
          <th scope="row" className="py-2 pr-4 text-left font-semibold text-[#6B6259]">Serving size</th>
          <td className="py-2 text-right font-medium">{serving ?? "Not verified"}</td>
        </tr>
        ) : null}
        {showCalories ? (
        <tr className="border-b border-[#E7DED2]">
          <th scope="row" className="py-2 pr-4 text-left font-semibold text-[#6B6259]">Calories</th>
          <td className="py-2 text-right font-medium">
            {calories != null ? `${calories} kcal` : calorieRange ?? "Not verified"}
          </td>
        </tr>
        ) : null}
        {rows.map((row) => (
          <tr key={row.key} className="border-b border-[#E7DED2] last:border-0">
            <th scope="row" className="py-2 pr-4 text-left font-semibold text-[#6B6259]">{row.label}</th>
            <td className="py-2 text-right font-medium">{cell(row.key, row.unit)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
