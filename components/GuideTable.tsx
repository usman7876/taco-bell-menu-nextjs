import Link from "next/link";

/**
 * Ranked table for the guide pages (/us/best-value, /us/lowest-calorie,
 * /us/highest-protein). Every row links to the dish's item page. The table
 * scrolls horizontally on narrow screens instead of pushing the page wider.
 */
export interface GuideRow {
  href: string;
  name: string;
  category: string;
  /** One right-aligned value per column header, already formatted. */
  values: string[];
}

export default function GuideTable({
  headers,
  rows,
  showCategory = true,
}: {
  headers: string[];
  rows: GuideRow[];
  /** Hide the Category column (used when the table already sits under a category heading). */
  showCategory?: boolean;
}) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Ranked dishes table — scroll sideways to see all columns">
      <table className="w-full min-w-[560px] border-collapse text-sm">
          <caption className="sr-only">Ranked dishes table</caption>
        <thead>
          <tr className="border-b border-[#E7DED2] text-left text-[#6B6259]">
            <th scope="col" className="py-2.5 pr-3 font-semibold">#</th>
            <th scope="col" className="py-2.5 pr-3 font-semibold">Dish</th>
            {showCategory ? (
              <th scope="col" className="py-2.5 pr-3 font-semibold">Category</th>
            ) : null}
            {headers.map((h) => (
              <th key={h} scope="col" className="py-2.5 pr-3 text-right font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.href} className="border-b border-[#E7DED2] last:border-0">
              <td className="py-2.5 pr-3 font-bold">{i + 1}</td>
              <td className="py-2.5 pr-3">
                <Link href={row.href} className="font-semibold text-[#5E2B97] hover:underline">
                  {row.name}
                </Link>
              </td>
              {showCategory ? (
                <td className="py-2.5 pr-3 text-[#6B6259]">{row.category}</td>
              ) : null}
              {row.values.map((v, j) => (
                <td key={j} className="py-2.5 pr-3 text-right font-semibold">
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
