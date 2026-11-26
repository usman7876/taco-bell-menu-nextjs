# Deployment — Taco Bell Menu Guide

## Target

Vercel. The project is a standard Next.js 16 App Router app with static, file-based menu data — no database, no API keys, no server-side secrets.

## Prerequisites

- The repository pushed to GitHub / GitLab / Bitbucket (Vercel imports from git).
- A Vercel account.
- Node 20 or newer (Vercel uses the version in `package.json` engines if set, otherwise its default — confirm Node 20+ in the project settings).

## Deploy steps

1. In Vercel, click **Add New → Project** and import the repository.
2. Leave the framework preset as **Next.js**. The build command is `npm run build` and the output is handled by Next.js — no custom settings needed.
3. Set the environment variable (optional but recommended):
   - `NEXT_PUBLIC_SITE_URL` — the public URL of the deployment, for example `https://tacobellmenu.example` while the placeholder is in use, or the real domain once one is bought.
   - If it is not set, the site falls back to the placeholder `https://tacobellmenu.example` in `lib/seo.ts` / `lib/site.ts`.
4. No other environment variables are required. There is no database, no CMS, no analytics key and no secret at launch.
5. Click **Deploy**. The first build takes a few minutes.
6. Vercel assigns a `*.vercel.app` URL. Use that for preview and testing until a custom domain is bought and connected.

## `.env.example`

Copy it to `.env.local` for local development:

```bash
cp .env.example .env.local
```

Contents:

```env
# Placeholder — no custom domain has been bought yet.
# Set this to the real domain (e.g. https://tacobellmenu.com) once it is bought.
NEXT_PUBLIC_SITE_URL=https://tacobellmenu.example
```

## After deploy — checks

- [ ] Homepage loads at `/` and `/us/`; the US homepage is the canonical target for “Taco Bell Menu”.
- [ ] `/us/menu`, `/us/deals`, `/us/nutrition` and `/us/search` all load.
- [ ] A category page (e.g. `/us/menu/tacos`) and an item page load.
- [ ] `/sitemap.xml` returns the sitemap and lists the static pages, categories and items — and **no** `/uk/`, `/ca/` or `/in/` URLs.
- [ ] `/robots.txt` returns `Allow: /` and points at the sitemap.
- [ ] Supporting pages load: `/about`, `/contact`, `/privacy`, `/terms`, `/disclaimer`, `/editorial-policy`, `/data-accuracy`.
- [ ] The contact form shows the “message was not sent” notice on submit (it must never fake a successful send).
- [ ] Canonical URLs in page metadata use the deployed site URL, not the placeholder — set `NEXT_PUBLIC_SITE_URL` before sharing the link publicly.
- [ ] No page claims the site is Taco Bell, takes orders, or shows invented prices/nutrition figures.

## Domains

**No domain has been bought.** Do not present the site as live on a custom domain. When a domain is bought:

1. Add it in Vercel (**Settings → Domains**).
2. Set `NEXT_PUBLIC_SITE_URL` to `https://<the-domain>` in Vercel (**Settings → Environment Variables**), then redeploy so canonical URLs, sitemap and Open Graph tags use the real domain.
3. Update `README.md` and this file to record the live domain.

## Rollback

Vercel keeps every deployment. To roll back, open the project in Vercel → **Deployments**, find the last good deployment, and click **Promote to Production**.
