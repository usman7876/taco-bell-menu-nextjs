// Site configuration.
// Set NEXT_PUBLIC_SITE_URL to the real domain when it is bought.
// Until then the default is an explicit placeholder and the site must NOT
// be presented as live on a custom domain: no domain has been bought yet.
export const SITE_NAME = "Taco Bell Menu";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://tacobellmenu.example";
export const SITE_DESCRIPTION =
  "The US Taco Bell menu — every item with reference prices, calories, allergen and vegetarian notes. Independent guide; not affiliated with Taco Bell.";
export const SITE_TAGLINE =
  "Reference prices, calories and nutrition for the US Taco Bell menu — verified, clearly labeled, no ordering.";
/** Country in scope for this launch: US is the default country (the root
 *  page redirects to /us). The UK menu is also live since 30 Nov 2026.
 *  Other countries are "coming soon". */
export const LIVE_COUNTRY = "US";
/** Date the menu data on this site was last checked, if known. */
export const SITE_LAST_UPDATED = "Not verified";
/**
 * Editor / reviewer name, given by the site owner on 26 November 2026
 * ("you can add it wherever it needs"). Used verbatim everywhere the
 * site names its editor — author box, "Reviewed by" lines. No biography,
 * credentials or photo are claimed for him: he owns and edits the site
 * and reviews the data.
 */
export const EDITOR_NAME = "Muhammad Usman Ali";
export const EDITOR_ROLE = "Owner and editor of this independent menu guide";

/**
 * Google AdSense (see ADSENSE.md in the project root).
 *
 * The site has no ads today and no AdSense account connected. These values
 * are all empty until the owner adds them as environment variables, and the
 * AdSlot component renders nothing visible while they are empty — no ad
 * code is loaded and no placeholder is shown.
 *
 * - NEXT_PUBLIC_ADSENSE_PUBLISHER_ID: the publisher ID from the AdSense
 *   account, e.g. "ca-pub-XXXXXXXXXXXXXXXX". The "ca-pub-" prefix is added
 *   automatically if it is left off.
 * - NEXT_PUBLIC_ADSENSE_SLOT_HOME / _CATEGORY / _ITEM: the ad-unit (slot)
 *   IDs for the three placements, one per page type. Each is empty until
 *   the owner creates the ad units in AdSense and pastes the real IDs in.
 *   No ID is invented or hard-coded anywhere.
 */
export const ADSENSE_PUBLISHER_ID = (() => {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() || "";
  if (!raw) return "";
  return raw.startsWith("ca-pub-") ? raw : `ca-pub-${raw}`;
})();
/** True only when a real publisher ID is configured. */
export const ADSENSE_ENABLED = ADSENSE_PUBLISHER_ID.length > 0;
/** Ad-unit (slot) IDs, one per placement. Empty until configured. */
export const ADSENSE_SLOTS = {
  home: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME?.trim() || "",
  category: process.env.NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY?.trim() || "",
  item: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ITEM?.trim() || "",
} as const;
