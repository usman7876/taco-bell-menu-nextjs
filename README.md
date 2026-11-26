# Taco Bell Menu — US Guide

An independent, informational guide to the Taco Bell menu in the United States: menu items by category, price ranges, calories, nutrition and allergen information, deals and the value menu, and breakfast.

This is **not** Taco Bell. It is not affiliated with, endorsed by, or connected to Taco Bell, Yum! Brands, or any franchisee, and it does not take orders. It exists to help people compare items, check calories, and see typical prices before they visit a restaurant.

## Status

- **Launch scope:** United States only (`/us/`), English only. No UK, Canada or India pages yet.
- **Domain:** none bought yet. The site uses the placeholder `https://tacobellmenu.example` (see `NEXT_PUBLIC_SITE_URL` in `.env.example`). Nothing is live on a custom domain.
- **Brand:** the site name and URL live in `lib/site.ts` (scaffold-owned): “Taco Bell Menu”, placeholder URL `https://tacobellmenu.example`.

## Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS 4
- **Fonts:** Plus Jakarta Sans + Manrope (see `app/layout.tsx`)
- **Data:** static, verified menu data in `lib/data/menu.ts` (no database, no CMS)
- **Hosting:** Vercel (see `DEPLOYMENT.md`)

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Node 20 or newer is required.

## Project structure

```
app/
  page.tsx                 # Root page (redirects / links into /us/)
  layout.tsx               # Root layout, fonts, global metadata
  globals.css              # Tailwind + design tokens (purple #5E2B97, charcoal, warm off-white)
  sitemap.ts               # Dynamic sitemap (static pages + categories + items)
  robots.ts                # robots.txt — allow all, sitemap reference
  us/
    page.tsx               # US homepage — owns the "Taco Bell Menu" cluster
    menu/                  # Full menu directory, categories, item pages
    deals/                 # Deals + value menu (incl. former "Dollar Menu")
    nutrition/             # Calories, nutrition, allergens
    search/                # Menu search
  about/ contact/ privacy/ terms/ disclaimer/
  editorial-policy/ data-accuracy/
                           # Supporting pages (SEO + trust)
lib/
  site.ts                  # Site name / URL (canonical source; scaffold-owned)
  seo.ts                   # Keyword-to-URL map, pageMetadata(), JSON-LD builders
  data/
    menu.ts                # Verified menu data: MENU_ITEMS + CATEGORIES
components/                # Shared UI components
public/                    # Static assets
```

## SEO

- `lib/seo.ts` holds `KEYWORD_MAP`: one canonical URL per keyword cluster (16 clusters), so pages do not compete with each other. Highlights:
  - “Taco Bell Menu” → `/us/`; “Taco Bell Menu Prices” / “Menu With Prices” → `/us/menu` (prices section); “Taco Bell Calories” / “Nutrition” / “Allergen Information” → `/us/nutrition`; “Taco Bell Deals” / “Value Menu” / “Dollar Menu” → `/us/deals`; category terms → `/us/menu/<category>`.
- Every page uses `pageMetadata()` for title, description, canonical URL and Open Graph tags.
- JSON-LD builders in `lib/seo.ts` cover `WebPage`, `BreadcrumbList` and `FAQPage` — use them only where the page actually has that content. **No fake ratings or reviews anywhere.**
- `app/sitemap.ts` builds the sitemap from `MENU_ITEMS` + `CATEGORIES`; `app/robots.ts` allows all crawlers.

## Data rules — read before editing menu data

1. **Never invent a value.** If a price, calorie count or allergen note cannot be traced to a source, mark it **“Not verified”** — do not guess.
2. **Prices are reference ranges**, not single “official” prices. Franchise locations set their own prices and they change over time.
3. **Nutrition comes from official sources first** (Taco Bell's published nutrition information), then reputable secondary sources. Record the verification date on the item.
4. **No medical or dietary advice.** Nutrition and allergen information is reference material only; pages must say so.
5. **Trademarks belong to Taco Bell / Yum! Brands.** Item names are used to identify what the guide describes; every supporting page states there is no affiliation or endorsement.
6. **US only at launch.** Do not add `/uk/`, `/ca/` or `/in/` pages or URLs until a later phase plans them.

## Design

Purple `#5E2B97`, charcoal, warm off-white. Plus Jakarta Sans for headings, Manrope for body. Plain Tailwind classes; no inline style hacks, no glassmorphism.

## Deployment

See `DEPLOYMENT.md`. Short version: import the repo into Vercel, Node 20+, no environment variables required except the optional `NEXT_PUBLIC_SITE_URL`.
