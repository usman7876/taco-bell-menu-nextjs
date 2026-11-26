import type { Nutrition } from "@/lib/data/menu";

const ROWS: { label: string; key: keyof Nutrition; unit: string }[] = [
  { label: "Protein", key: "protein", unit: "g" },
  { label: "Total fat", key: "totalFat", unit: "g" },
  { label: "Saturated fat", key: "saturatedFat", unit: "g" },
  { label: "Carbohydrates", key: "carbohydrates", unit: "g" },
  { label: "Dietary fiber", key: "dietaryFiber", unit: "g" },
  { label: "Sugar", key: "sugar", unit: "g" },
  { label: "Sodium", key: "sodium", unit: "mg" },
];

function cell(nutrition: Nutrition | null, key: keyof Nutrition): string {
  const v = nutrition?.[key];
  return v == null ? "Not verified" : String(v);
}

/** Full nutrition table. Any value that is null/empty shows "Not verified" — never invented. */
export default function NutritionTable({
  nutrition,
  serving,
  calories,
}: {
  nutrition: Nutrition | null;
  serving: string | null;
  calories: number | null;
}) {
  return (
    <table className="w-full text-sm">
      <caption className="sr-only">Nutrition facts</caption>
      <tbody>
        <tr className="border-b border-[#E7DED2]">
          <th scope="row" className="py-2 pr-4 text-left font-semibold text-[#6B6259]">Serving size</th>
          <td className="py-2 text-right font-medium">{serving ?? "Not verified"}</td>
        </tr>
        <tr className="border-b border-[#E7DED2]">
          <th scope="row" className="py-2 pr-4 text-left font-semibold text-[#6B6259]">Calories</th>
          <td className="py-2 text-right font-medium">{calories != null ? `${calories} kcal` : "Not verified"}</td>
        </tr>
        {ROWS.map((row) => (
          <tr key={row.key} className="border-b border-[#E7DED2] last:border-0">
            <th scope="row" className="py-2 pr-4 text-left font-semibold text-[#6B6259]">{row.label}</th>
            <td className="py-2 text-right font-medium">
              {cell(nutrition, row.key) === "Not verified" ? "Not verified" : `${cell(nutrition, row.key)} ${row.unit}`}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
