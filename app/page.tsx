import { permanentRedirect } from "next/navigation";

/** Country-first routing: the root always sends visitors to the US menu. */
export default function RootPage() {
  // 308 Permanent (2026-12-13 audit): the root always sends visitors
  // to the US menu, so the redirect is permanent, not temporary —
  // this consolidates signals on /us instead of re-crawling / forever.
  permanentRedirect("/us");
}
