import Link from "next/link";
import { bestOfEntries } from "@/lib/editorial";

/**
 * The single "Best of" section: five picks, each computed from the site's
 * own verified data — best value, highest protein, lowest calorie, best
 * vegetarian and best for groups. Each entry links to its guide page and
 * to its top item (or items, where the top two tie). No popularity pick:
 * the site has no popularity data.
 */
export default function BestOfSection() {
  const entries = bestOfEntries();
  if (entries.length === 0) return null;
  return (
    <section aria-labelledby="best-of-heading" className="mt-8">
      <h2 id="best-of-heading" className="text-2xl font-extrabold">
        Best of Taco Bell
      </h2>
      <p className="mt-1 max-w-3xl text-sm text-[#6B6259]">
        Five picks, each worked out from the site&apos;s own verified prices, calories, protein
        and pack contents — not from popularity, because this site has no popularity data. Every
        pick links to the guide that explains its ranking and to the winning dish.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {entries.map((entry) => (
          <article
            key={entry.key}
            className="rounded-md border border-[#E7DED2] bg-white p-5"
          >
            <h3 className="text-lg font-bold">{entry.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#232323]">{entry.blurb}</p>
            <p className="mt-3 text-sm">
              {entry.items.map((item, i) => (
                <span key={item.slug}>
                  {i > 0 ? " · " : ""}
                  <Link
                    href={`/us/item/${item.slug}`}
                    className="font-semibold text-[#5E2B97] hover:underline"
                  >
                    {item.name} →
                  </Link>
                </span>
              ))}
            </p>
            <p className="mt-2 text-sm">
              <Link
                href={entry.guideHref}
                className="font-semibold text-[#5E2B97] hover:underline"
              >
                {entry.guideLabel} →
              </Link>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
