// Site configuration.
// Set NEXT_PUBLIC_SITE_URL to the real domain when it is bought.
// Until then the default is an explicit placeholder and the site must NOT
// be presented as live on a custom domain: no domain has been bought yet.
export const SITE_NAME = "Taco Bell Menu";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://tacobellmenu.example";
export const SITE_DESCRIPTION =
  "The Taco Bell menu for the United States — every item with reference prices, calories, allergen and vegetarian notes, and customizations. Full nutrition is not published for items; where it is unverified the site says so. Independent reference guide; not affiliated with Taco Bell.";
export const SITE_TAGLINE =
  "Reference prices, calories and nutrition for the US Taco Bell menu — verified, clearly labeled, no ordering.";
/** Country in scope for this launch. Other countries are "coming soon". */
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
