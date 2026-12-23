# AdSense — how to activate ads on this site

This site has **no ads today** and **no AdSense account connected**. The ad
slots are already built into the pages, but they show nothing and load no ad
code until the steps below are done. Nothing on the site changes for visitors
until then.

## What is already in place

- `components/AdSlot.tsx` — one reusable ad slot component. It reads the
  publisher ID from `lib/site.ts` and takes its ad-unit (slot) ID as a prop.
- One slot on each of three page types, and nowhere else:
  - Homepage (`app/us/page.tsx`) — after the "Taco Bell menu at a glance"
    block, before the category tiles.
  - Category pages (`app/us/menu/[category]/page.tsx`) — after the answer
    table, before the item cards.
  - Item pages (`app/us/item/[slug]/page.tsx`) — after the main content
    (nutrition, allergens, customization, sources, FAQ), before
    "Related items".
- `public/ads.txt` — currently contains only a comment. The real
  authorized-seller line is added after approval (see below).

## Step 1 — Get approved by AdSense

Apply at [Google AdSense](https://www.google.com/adsense/) with the live
site. Wait for approval before doing anything else on this page.

## Step 2 — Add the publisher ID and slot IDs in Vercel

In the Vercel dashboard, open this project → Settings → Environment
Variables, and add these four variables (Production scope):

| Variable | Where it comes from |
| --- | --- |
| `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` | AdSense → Account → Account information → Publisher ID. It looks like `ca-pub-XXXXXXXXXXXXXXXX`. The `ca-pub-` prefix may be left off; the site adds it automatically. |
| `NEXT_PUBLIC_ADSENSE_SLOT_HOME` | AdSense → Ads → Ad units → create one ad unit for the homepage, copy its "Ad unit ID" (a number like `1234567890`). |
| `NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY` | Same, one ad unit for category pages. |
| `NEXT_PUBLIC_ADSENSE_SLOT_ITEM` | Same, one ad unit for item pages. |

Then redeploy the site (Vercel → Deployments → Redeploy). Environment
variables only take effect on a new deployment — changing them alone does
not update the live site.

No code changes are needed: the component reads these variables and the
AdSense script is loaded automatically once the publisher ID is set.

## Step 3 — Add the ads.txt line

After approval, AdSense shows the site's authorized-seller line under
Account → Account information. Open `public/ads.txt`, and add that line —
it looks like this (replace `pub-XXXXXXXXXXXXXXXX` with the real publisher
ID from the account; never invent or guess one):

```
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

Then deploy. AdSense checks `https://<your-domain>/ads.txt` and marks the
site as authorized once the line matches the account.

## How to check it worked

1. Open the homepage, a category page, and an item page.
2. Ads should appear in the slot position on each page (one ad per page);
   the reserved min-height space returns automatically once the slot IDs
   are wired. AdSense can take some time to start serving ads after setup,
   so an empty space on the first check does not necessarily mean something
   is broken.
3. In the browser, open View Source and confirm the AdSense script
   (`pagead2.googlesyndication.com/pagead/js/adsbygoogle.js`) is loaded —
   it is only loaded once a publisher ID is configured.

## How it behaves while ads are off

- No publisher/slot IDs configured → the slot renders **nothing**: zero
  height, no reserved space, no visible gap (owner decision 24 Dec 2026 —
  the earlier reserved-height blank gap looked broken to visitors and to
  the AdSense reviewer while approval is pending). No ad code loaded, no
  third-party requests from the slot component.
- When the slot IDs are wired on approval day, the reserved space returns
  automatically with the ad unit: `min-height: 100px` on mobile and
  `250px` on desktop, so the ad fills held space instead of pushing page
  content down. A responsive ad can still end up taller than the reserved
  height, so a small shift on activation is possible, but the common case
  is covered.

## Rules for this site

- Never invent a publisher ID, slot ID, account detail, or date. Every ID
  comes from the real AdSense account.
- One ad slot per page type only. No popups, no sticky ads, no
  interstitials, no ads above a page's main heading.
- AdSense approval is a separate step from the site itself: adding the IDs
  above does not make the site approved, and ads will not serve until
  Google approves the site.

## Readiness audit — 19 December 2026

Verdict: site is structurally AdSense-ready; application should wait for
the blockers below. Approval is Google's decision and is never guaranteed.

### Blockers only the owner can clear
1. Working contact email (contact@tacobellmenuguide.com) created in
   Hostinger, then added to the Contact page. Today the form is an honest
   demonstration that sends nothing — reviewers check contactability, so
   this is the single biggest fixable rejection risk.
2. AdSense account completed and verified (identity, address, payments).
   One AdSense account per person.
3. The application itself, submitted by the owner for
   www.tacobellmenuguide.com.

### Recommended timing
Apply when roughly 100+ of the 353 pages are confirmed indexed and the
contact email is live. On 19 Dec 2026: 43 indexed / 92 queued / 218
remaining. Applying much earlier risks a "low value content" rejection;
re-applying after a rejection takes weeks. Indexing and AdSense
preparation run together; the application is the last step.

### Approval-day checklist (in order)
1. In AdSense, add the site and wait for the approval email. Do not add
   any ID to the site before approval.
2. Create three ad units (home, category, item) and note their slot IDs.
3. Set the four Vercel env vars (Step 2 above) and redeploy.
4. Add the real ads.txt line (Step 3 above) and deploy.
5. Consent for EEA/UK: Google requires a Google-certified consent
   management platform (CMP) to serve personalized ads to EEA/UK
   visitors. Easiest route: enable Google's own "Privacy & messaging"
   GDPR message in the AdSense account and add its script; alternative
   is a certified third-party CMP. Decide at approval — no fake banner
   before then. UK traffic makes this non-optional for personalized ads.
6. Update the Privacy Policy Advertising section from future tense to
   present tense the same day ads go live, with a new date.
7. Verify: ads render in the slot positions (reserved space returns when
   slots are wired), no layout shift into clickable
   elements, ads.txt authorized in AdSense, mobile check on a real phone.
8. Optional later decision: ad slots currently exist only on US home,
   category and item pages. UK pages and guide pages have none. Adding
   slots there is a separate, deliberate decision — keep one slot per
   page maximum and never above the main heading.

### Audit findings summary (19 Dec 2026)
- 386 built HTML pages; median ~931 words; no thin content pages
  (thinnest real page: Contact, ~405 words); zero duplicate titles.
- Trust pages complete and honest; privacy discloses GA4 (live 18 Dec)
  and future advertising with opt-outs; non-affiliation disclaimer in
  footer on every page and on About/Contact/Disclaimer.
- No official logos; original "TB" favicon; AI illustrations captioned.
- Trademark-in-domain residual risk remains (tacobellmenuguide.com);
  mitigated by disclaimers, never eliminated. Header now also carries
  "Independent guide — not Taco Bell".
- HTTPS, robots.txt, 353-URL sitemap, image caching, security headers
  in place. No popups/interstitials anywhere.
