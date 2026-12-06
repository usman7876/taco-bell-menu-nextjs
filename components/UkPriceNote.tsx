/**
 * Delivery-price banner shown on every UK page. Taco Bell UK publishes
 * no prices on its own site, so every £ figure on this site is a delivery
 * reference price from one London branch — the banner says so plainly,
 * on every page, so no price is ever mistaken for an official or
 * national one.
 */
export default function UkPriceNote() {
  return (
    <p className="mt-3 rounded-md border border-[#E9B44C] bg-[#FDF8F0] p-3 text-sm leading-relaxed text-[#7A5A00]">
      Prices on this page are delivery reference prices from Just Eat, Taco Bell Holborn, London,
      seen 30 November 2026 — not official or national prices. Taco Bell UK publishes no prices
      on its own site, delivery prices are higher than in-store, and prices vary by location.
      Check the Taco Bell app or in store before ordering. This is an independent reference
      guide, not affiliated with Taco Bell, and does not take orders.
    </p>
  );
}
