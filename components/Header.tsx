"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SearchBox from "./SearchBox";

const NAV = [
  { href: "/us", label: "Home" },
  { href: "/us/menu", label: "Full Menu" },
  { href: "/us/deals", label: "Deals & Value" },
  { href: "/us/nutrition", label: "Nutrition" },
  { href: "/us/compare", label: "Compare" },
  { href: "/uk", label: "UK Menu" },
  { href: "/us/country", label: "Countries" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // The logo badge and link follow the country the visitor is browsing:
  // "UK" on /uk pages, "US" everywhere else.
  const isUk = pathname?.startsWith("/uk") ?? false;

  return (
    <header className="sticky top-0 z-30 border-b border-[#E7DED2] bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
        <Link href={isUk ? "/uk" : "/us"} className="flex items-baseline gap-2" aria-label={isUk ? "Taco Bell Menu — UK homepage" : "Taco Bell Menu — US homepage"}>
          <span className="text-2xl font-extrabold tracking-tight text-[#5E2B97]">Taco Bell Menu</span>
          <span className="rounded-sm bg-[#F3EEFB] px-1.5 py-0.5 text-xs font-bold text-[#5E2B97]">{isUk ? "UK" : "US"}</span>
          <span className="hidden text-xs font-medium text-[#6B6259] lg:inline">Independent guide — not Taco Bell</span>
        </Link>
        <div className="order-3 w-full sm:order-none sm:w-auto sm:min-w-56 sm:flex-1">
          <SearchBox />
        </div>
        <button
          type="button"
          className="ml-auto flex min-h-11 items-center rounded-md border border-[#E7DED2] px-3 py-2 text-sm font-semibold text-[#1F1B24] sm:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close menu" : "Menu"}
        </button>
        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-x-4 text-sm font-medium sm:flex sm:w-auto sm:flex-row sm:items-center`}
        >
          {NAV.map((item) => {
            const active = pathname === item.href || (item.href !== "/us" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`flex min-h-11 items-center sm:min-h-0 sm:py-1 ${
                  active
                    ? "font-bold text-[#5E2B97] underline underline-offset-4"
                    : "text-[#232323] hover:text-[#5E2B97] hover:underline hover:underline-offset-4"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
