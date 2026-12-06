import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "That page does not exist on Taco Bell Menu Guide. Try searching the menu, or browse the categories.",
};

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-extrabold">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-[#6B6259]">
        That page does not exist, or the item was removed. Try searching the menu, or browse the categories.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/us"
          className="rounded-md bg-[#5E2B97] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4A2178]"
        >
          US Homepage
        </Link>
        <Link
          href="/us/menu"
          className="rounded-md border border-[#E7DED2] bg-white px-5 py-2.5 text-sm font-medium hover:bg-[#FDF8F0]"
        >
          Full Menu
        </Link>
      </div>
    </div>
  );
}
