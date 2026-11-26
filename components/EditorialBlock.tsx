import Link from "next/link";
import type { EditorialBlockData } from "@/lib/editorial";
import { valueNote, EDITORIAL_TOP_COUNT } from "@/lib/editorial";
import { priceRangeLabel } from "@/lib/format";

/**
 * Original editorial notes for one of the top-20 best-value dishes.
 * Shown only on those dishes' pages. The "Value note" figure is computed
 * from the ranking row, never hand-typed.
 */
export default function EditorialBlock({ block }: { block: EditorialBlockData }) {
  const { item, rank, row, copy } = block;
  return (
    <section
      aria-labelledby="editorial-heading"
      className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"
    >
      <h2 id="editorial-heading" className="text-xl font-extrabold">
        Our notes on the {item.name}
      </h2>
      <p className="mt-2 text-sm text-[#6B6259]">
        Ranked #{rank} of the top {EDITORIAL_TOP_COUNT} dishes in our best-value ranking — most
        calories per dollar — computed from verified prices and calories. See the full ranking on
        the{" "}
        <Link href="/us/best-value" className="font-semibold text-[#5E2B97] hover:underline">
          best value guide
        </Link>
        .
      </p>

      <h3 className="mt-5 font-bold">What it is</h3>
      <p className="mt-1 text-sm leading-relaxed text-[#232323]">{copy.what}</p>

      <h3 className="mt-4 font-bold">Who it suits</h3>
      <p className="mt-1 text-sm leading-relaxed text-[#232323]">{copy.who}</p>

      <h3 className="mt-4 font-bold">Best way to order it</h3>
      <p className="mt-1 text-sm leading-relaxed text-[#232323]">{copy.order}</p>

      <h3 className="mt-4 font-bold">Value note</h3>
      <p className="mt-1 text-sm leading-relaxed text-[#232323]">{valueNote(row)}</p>
      <p className="mt-1 text-sm leading-relaxed text-[#232323]">
        Reference price range: {priceRangeLabel(item)}. Prices vary by location.
      </p>
    </section>
  );
}
