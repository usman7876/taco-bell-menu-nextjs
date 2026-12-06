"use client";

// AdSense-ready ad slot.
//
// HOW TO ACTIVATE: see ADSENSE.md in the project root. In short: add
// NEXT_PUBLIC_ADSENSE_PUBLISHER_ID (and the three NEXT_PUBLIC_ADSENSE_SLOT_*
// IDs) as environment variables in Vercel. Until then this component
// renders nothing visible and loads no ad code at all.
//
// BEHAVIOUR WHEN OFF (no publisher ID, or no slot ID for this placement):
// renders an empty <div> that reserves space with a min-height
// (100px on mobile, 250px on desktop — the heights a responsive display
// ad most commonly takes) and has NO visible styling: no box, no border,
// no background, no text, no "Advertisement" label. The space is reserved
// so that when ads are switched on later, the ad fills space that is
// already there instead of pushing the page content down (no layout
// shift). Trade-off, stated plainly: while ads are off, that reserved
// space is blank vertical whitespace between sections. A responsive ad
// can still end up taller than the reserved height, so a small shift on
// activation is possible, but the common case is covered.
//
// BEHAVIOUR WHEN ON (publisher ID + slot ID both configured): renders the
// real AdSense <ins class="adsbygoogle"> unit (data-ad-format="auto",
// data-full-width-responsive="true") and pushes to window.adsbygoogle in
// a client effect. The AdSense script itself is only loaded in that case
// (loadAdSenseScript below, gated the same way) — it is never requested
// while ads are off, so no third-party ad code runs on the site today.
//
// Slot IDs come from props, never hard-coded here. There is exactly one
// AdSlot per page type (homepage, category page, item page). No popups,
// no sticky ads, no interstitials.
import { useEffect, useRef } from "react";
import { ADSENSE_ENABLED, ADSENSE_PUBLISHER_ID } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

type AdSlotProps = {
  /** The AdSense ad-unit (slot) ID for this placement, e.g. "1234567890".
   *  Pass the matching value from ADSENSE_SLOTS in lib/site.ts. Empty
   *  until the owner creates the ad unit in AdSense — never invent one. */
  slotId?: string;
  /** Extra classes on the reserved-space wrapper (e.g. spacing). */
  className?: string;
};

const ADSENSE_SCRIPT_SRC =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";

/** Load the AdSense script once, only when ads are actually enabled. */
function loadAdSenseScript(publisherId: string): void {
  if (typeof document === "undefined") return;
  if (document.querySelector(`script[src^="${ADSENSE_SCRIPT_SRC}"]`)) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `${ADSENSE_SCRIPT_SRC}?client=${encodeURIComponent(publisherId)}`;
  script.crossOrigin = "anonymous";
  document.head.appendChild(script);
}

export default function AdSlot({ slotId = "", className = "" }: AdSlotProps) {
  // One push per mounted slot, even if React runs the effect twice
  // (StrictMode in development).
  const pushedRef = useRef(false);
  const active = ADSENSE_ENABLED && slotId.trim().length > 0;

  useEffect(() => {
    if (!active || pushedRef.current) return;
    pushedRef.current = true;
    loadAdSenseScript(ADSENSE_PUBLISHER_ID);
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense failed to load (for example an ad blocker stopped it).
      // The reserved space simply stays empty — an ad slot must never
      // throw and break the page.
    }
  }, [active]);

  return (
    <div
      aria-hidden={active ? undefined : true}
      className={`min-h-[100px] md:min-h-[250px] ${className}`}
    >
      {active ? (
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={ADSENSE_PUBLISHER_ID}
          data-ad-format="auto"
          data-ad-slot={slotId}
          data-full-width-responsive="true"
        />
      ) : null}
    </div>
  );
}
