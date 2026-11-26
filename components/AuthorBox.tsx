import Link from "next/link";
import { EDITOR_NAME, EDITOR_ROLE } from "@/lib/site";

/**
 * The site's editor, named in full. The name was given by the site owner
 * on 26 November 2026. Nothing is invented about him here: no biography,
 * no credentials, no photo — only what is true, that he owns and edits
 * this independent guide and reviews its data.
 */
export function AuthorBox() {
  return (
    <section
      aria-labelledby="editor-heading"
      className="mt-8 rounded-lg border border-[#5E2B97]/25 bg-[#5E2B97]/5 p-5"
    >
      <h2 id="editor-heading" className="text-xl font-bold text-neutral-900">
        Who runs this guide
      </h2>
      <p className="mt-3 text-lg font-extrabold text-[#5E2B97]">{EDITOR_NAME}</p>
      <p className="mt-1 text-sm font-semibold text-neutral-900">{EDITOR_ROLE}</p>
      <p className="mt-3 leading-relaxed text-neutral-700">
        Muhammad Usman Ali owns and edits Taco Bell Menu Guide. He checks the menu data against
        Taco Bell&apos;s own published sources, reviews prices, calories and allergen notes before
        they are published, and corrects them when the official sources change. He is not employed
        by Taco Bell and has no connection to Taco Bell Corp. or Yum! Brands.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-neutral-700">
        <Link href="/editorial-policy" className="font-medium text-[#5E2B97] hover:underline">
          Read the editorial policy
        </Link>{" "}
        ·{" "}
        <Link href="/data-accuracy" className="font-medium text-[#5E2B97] hover:underline">
          How we check our data
        </Link>
      </p>
    </section>
  );
}

/**
 * Short "Reviewed by" line, worded identically everywhere it appears
 * (homepage, category pages, item pages). "Reviewed by" here means the
 * editor checked the page's data against the sources listed on the page.
 */
export function ReviewedBy() {
  return (
    <p className="text-sm text-neutral-700">
      Reviewed by <span className="font-semibold text-neutral-900">{EDITOR_NAME}</span>
    </p>
  );
}
