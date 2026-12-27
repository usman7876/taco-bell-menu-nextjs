"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS, CATEGORIES } from "@/lib/data/menu";

export default function SearchBox({ placeholder = "Search by name, category, or ingredient…" }: { placeholder?: string }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);

  const suggestions = useMemo(() => {
    const normalize = (s: string) => s.toLowerCase().replace(/[-_]+/g, " ").replace(/[’']/g, "");
    const q = normalize(value.trim());
    if (q.length < 2) return [];
    return UNIQUE_MENU_ITEMS.filter((item) => {
      const category = CATEGORIES.find((c) => c.slug === item.category);
      const haystack = normalize(`${item.name} ${item.slug} ${category?.name ?? ""} ${item.ingredients.join(" ")}`);
      return q.split(/\s+/).every((word) => haystack.includes(word));
    }).slice(0, 6);
  }, [value]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    router.push(`/us/search?q=${encodeURIComponent(value.trim())}`);
    setOpen(false);
  }

  return (
    <form onSubmit={submit} className="relative w-full" role="search">
      <div className="flex overflow-hidden rounded-md border border-[#E7DED2] bg-white focus-within:border-[#5E2B97] focus-within:ring-2 focus-within:ring-[#5E2B97]/20">
        <label htmlFor="site-search" className="sr-only">Search the menu</label>
        <input
          id="site-search"
          type="search"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder={placeholder}
          autoComplete="off"
          aria-expanded={open && suggestions.length > 0}
          aria-controls="site-search-suggestions"
          role="combobox"
          className="w-full px-4 py-2.5 text-sm outline-none placeholder:text-[#6B6259]"
        />
        <button type="submit" className="shrink-0 bg-[#5E2B97] px-5 text-sm font-semibold text-white hover:bg-[#4A2178]">
          Search
        </button>
      </div>
      {open && suggestions.length > 0 ? (
        <ul id="site-search-suggestions" role="listbox" aria-label="Search suggestions" className="absolute inset-x-0 z-20 mt-2 overflow-hidden rounded-md border border-[#E7DED2] bg-white shadow-lg">
          {suggestions.map((item) => (
            <li key={item.slug} role="option" aria-selected={false}>
              <Link
                href={`/us/item/${item.slug}`}
                className="block px-4 py-3 text-sm hover:bg-[#FDF8F0]"
              >
                <span className="font-semibold">{item.name}</span>
                <span className="text-[#6B6259]"> — {CATEGORIES.find((c) => c.slug === item.category)?.name ?? item.category}</span>
              </Link>
            </li>
          ))}
          <li>
            <button
              type="submit"
              className="block w-full px-4 py-3 text-left text-sm font-semibold text-[#5E2B97] hover:bg-[#FDF8F0]"
            >
              See all results for “{value.trim()}”
            </button>
          </li>
        </ul>
      ) : null}
    </form>
  );
}
