import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell gift cards explained: $5 minimum in restaurants, $10 eGift and $15 physical online, no fees, no expiry, where each kind works, balance checks.";
  return pageMetadata({
    title: "Taco Bell Gift Cards — Where to Buy, Minimums & Balance",
    description,
    path: "/us/gift-cards",
    keywords: [
      "taco bell gift cards",
      "taco bell gift card balance",
      "where to buy taco bell gift cards",
      "taco bell egift card",
      "do taco bell gift cards expire",
      "taco bell gift card minimum",
    ],
  });
}

/**
 * Gift-card explainer — informational only. Every fact comes from Taco
 * Bell's official gift-card FAQ and promotion terms, read 13 Dec 2026.
 * This page never collects card numbers and has no balance checker:
 * buying, balance checks and reloads happen on Taco Bell's own site,
 * app, restaurants and phone line, linked out below. The "what it buys"
 * counts are computed from this site's verified menu data.
 */

const CHECKED = "December 13, 2026";

export default function GiftCardsPage() {
  // Current menu only: dishes not listed in the 1 January 2027 check are
  // not something a gift card can buy today, so they are excluded.
  const priced = UNIQUE_MENU_ITEMS.filter(
    (i) => i.priceMax != null && i.onOfficialMenu !== false,
  );
  const under = (amount: number) =>
    priced.filter((i) => (i.priceMax ?? Infinity) <= amount).length;

  const faqs = [
    {
      question: "Where can I buy a Taco Bell gift card?",
      answer:
        "Three places, per Taco Bell's official gift-card FAQ: participating Taco Bell locations (physical cards), the Taco Bell website and mobile app (physical and eGift cards), and various retailers including Target, Walmart and Walgreens (physical cards). Bulk and corporate orders of more than 10 cards go through Taco Bell's bulk ordering website.",
    },
    {
      question: "What is the minimum and maximum gift card amount?",
      answer:
        "Online, the minimum total order value is $10 for eGift cards and $15 for physical gift cards. At a participating Taco Bell location, physical cards start at a $5 minimum. The most you can order on the website is 10 cards, with a maximum of $100 per card.",
    },
    {
      question: "Do Taco Bell gift cards expire or have fees?",
      answer:
        "No. In Taco Bell's words, its eGift cards and gift cards do not have any fees and the value never expires. There is no dormancy charge quietly eating the balance.",
    },
    {
      question: "Where can I use a Taco Bell gift card?",
      answer:
        "A physical gift card is redeemable at participating Taco Bell locations in the United States, in the Taco Bell mobile app, on the website and at kiosks. An eGift card is narrower: it can only be redeemed through the Taco Bell website or mobile app — not at the register or drive-thru. That difference is the main thing to know before gifting one.",
    },
    {
      question: "How do I check my Taco Bell gift card balance?",
      answer:
        "Through Taco Bell's own channels only: the gift-card section at tacobell.com/gift-cards, the number on the back of the card — (888) 999-5605 — or in the Taco Bell app once the card is registered to your account. This site cannot check balances and will never ask for your card number; be wary of any site that does.",
    },
    {
      question: "Can I reload a Taco Bell gift card?",
      answer:
        "Yes. eGift and physical cards can be reloaded on the Taco Bell website (scroll to the reload section) or in the app's gift card section, and physical cards can also be reloaded in person at a participating location. Registering the card to your app account also makes the balance visible there.",
    },
    {
      question: "What if my gift card is lost or stolen?",
      answer:
        "Call (888) 999-5605 to freeze the balance, then submit Taco Bell's Gift Card Service Form with proof of purchase; processing takes 2–4 weeks. Proof of purchase is required — without it, the unused value cannot be replaced. Treat the card like cash.",
    },
    {
      question: "Can I get a refund or cash back?",
      answer:
        "Activations are final: there are no refunds or returns on gift card purchases, and cards are not redeemable for cash except where the law requires it. Some states allow cash back below a small balance — for example under $10 in California, under $5 in New York and several other states, under $1 in Rhode Island and Vermont — claimed through Taco Bell's Online Service Form, with payment by check after 3–4 weeks.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/us" },
              { name: "Gift cards", path: "/us/gift-cards" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Gift cards" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell gift cards, explained</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell sells physical gift cards and eGift cards. The short version:{" "}
        <strong>$5 minimum in a restaurant, $10 for an eGift card online, $15 for a physical
        card online</strong>, up to $100 per card — with <strong>no fees and no expiry</strong>.
        The one catch is where each kind works: a physical card works everywhere, an eGift
        card only on the website and in the app.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Details checked: {CHECKED} · Source: Taco Bell&apos;s official gift-card FAQ and
        promotion terms
      </p>

      <section aria-labelledby="buy-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="buy-heading" className="text-xl font-extrabold">Where to buy, and the minimums</h2>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Gift card buying routes and minimums">
          <table className="w-full min-w-[520px] border-collapse text-sm">
          <caption className="sr-only">Gift card options compared</caption>
            <thead>
              <tr className="border-b border-[#E7DED2] text-left text-[#6B6259]">
                <th scope="col" className="py-2.5 pr-3 font-semibold">Where</th>
                <th scope="col" className="py-2.5 pr-3 font-semibold">Card kind</th>
                <th scope="col" className="py-2.5 pr-3 text-right font-semibold">Minimum</th>
                <th scope="col" className="py-2.5 pr-3 text-right font-semibold">Maximum</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#E7DED2]">
                <td className="py-2.5 pr-3 font-semibold">Participating Taco Bell locations</td>
                <td className="py-2.5 pr-3">Physical</td>
                <td className="py-2.5 pr-3 text-right font-semibold">$5</td>
                <td className="py-2.5 pr-3 text-right">Not stated</td>
              </tr>
              <tr className="border-b border-[#E7DED2]">
                <td className="py-2.5 pr-3 font-semibold">Taco Bell website / mobile app</td>
                <td className="py-2.5 pr-3">eGift (digital)</td>
                <td className="py-2.5 pr-3 text-right font-semibold">$10</td>
                <td className="py-2.5 pr-3 text-right">$100 per card</td>
              </tr>
              <tr className="border-b border-[#E7DED2]">
                <td className="py-2.5 pr-3 font-semibold">Taco Bell website / mobile app</td>
                <td className="py-2.5 pr-3">Physical, by post</td>
                <td className="py-2.5 pr-3 text-right font-semibold">$15</td>
                <td className="py-2.5 pr-3 text-right">$100 per card</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-semibold">Retailers (incl. Target, Walmart, Walgreens)</td>
                <td className="py-2.5 pr-3">Physical</td>
                <td className="py-2.5 pr-3 text-right">Set by retailer</td>
                <td className="py-2.5 pr-3 text-right">Set by retailer</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Online orders are capped at 10 cards; larger orders go through Taco Bell&apos;s
          bulk/corporate ordering site. eGift cards are delivered by email (or phone number)
          as early as 20 minutes after purchase and up to 6 hours — check spam or junk folders
          before assuming one is lost. Physical cards ordered online ship by FedEx, with
          processing and shipping fees on faster options; buying in a restaurant avoids those.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          One dated offer ran in December 2026 and has now ended: from 1 to 14 December 2026,
          eligible eGift cards of $50 or more bought at tacobell.com/gift-cards were 20% off,
          up to $100 off per order, per Taco Bell&apos;s official promotion terms. That
          promotion is over, so do not expect the discount at checkout — the gift-card page
          itself is the authority on what, if anything, is running now.
        </p>
      </section>

      <section aria-labelledby="use-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="use-heading" className="text-xl font-extrabold">Where each kind of card works</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>Physical gift card:</strong> participating Taco Bell locations in the
            United States, the mobile app, the website and kiosks.
          </li>
          <li>
            <strong>eGift card:</strong> only the Taco Bell website or mobile app. It cannot be
            swiped or scanned at a register or drive-thru, so it suits someone who orders
            ahead in the app.
          </li>
          <li>
            <strong>Fees and expiry:</strong> none. The value never expires and no service fee
            is charged on unused balances.
          </li>
          <li>
            <strong>Refunds:</strong> activations are final — no refunds or returns — and cards
            are not redeemable for cash except where state law requires small-balance cash
            back.
          </li>
        </ul>
      </section>

      <section aria-labelledby="balance-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="balance-heading" className="text-xl font-extrabold">
          Checking a balance, reloading, lost cards
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Balances are checked only through Taco Bell&apos;s own channels: the gift-card
          section at{" "}
          <a
            href="https://www.tacobell.com/gift-cards"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5E2B97] hover:underline"
          >
            tacobell.com/gift-cards
          </a>
          , the phone number on the back of the card, <strong>(888) 999-5605</strong>, or in
          the app once the card is registered to your account under the payments section.{" "}
          <strong>This site has no balance checker and will never ask for a card number</strong>{" "}
          — any page that asks you to type one in outside Taco Bell&apos;s own site or app
          should be treated as a scam.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Cards are reloadable on the website, in the app, and — for physical cards — in
          person at a participating location. If a card is lost, stolen or damaged, call
          (888) 999-5605 to freeze the balance, then submit the Gift Card Service Form with
          proof of purchase; replacement takes 2–4 weeks, and proof of purchase is required.
        </p>
      </section>

      <section aria-labelledby="value-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="value-heading" className="text-xl font-extrabold">What a gift card buys</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Against this site&apos;s verified reference prices (which vary by location),{" "}
          {under(10)} of the {priced.length} priced dishes on the current official menu cost
          $10 or less even at the top of
          their price range, {under(15)} cost $15 or less, and {under(25)} cost $25 or less.
          In practice a $10 eGift card covers most single items and several combos; $25 covers
          two people ordering from the value end of the menu. The{" "}
          <Link href="/us/under-5-dollars" className="font-semibold text-[#5E2B97] hover:underline">
            under $5 guide
          </Link>{" "}
          and{" "}
          <Link href="/us/meal-deals-under-10-dollars" className="font-semibold text-[#5E2B97] hover:underline">
            meal deals under $10
          </Link>{" "}
          show the arithmetic. Note that buying a gift card does not earn{" "}
          <Link href="/us/rewards" className="font-semibold text-[#5E2B97] hover:underline">
            Rewards points
          </Link>{" "}
          — gift card purchases are excluded from earning.
        </p>
      </section>

      <section aria-labelledby="faq-heading" className="mt-12">
        <h2 id="faq-heading" className="text-2xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-4 space-y-4">
          {faqs.map((f) => (
            <div key={f.question}>
              <h3 className="text-lg font-bold">{f.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">
        This is an independent reference guide, not affiliated with Taco Bell. Gift-card
        details are from Taco Bell&apos;s official gift-card FAQ and promotion terms as read
        on {CHECKED}; Taco Bell&apos;s own pages and card terms are the authority. To buy a
        card or check a balance, use{" "}
        <a
          href="https://www.tacobell.com/gift-cards"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#5E2B97] hover:underline"
        >
          tacobell.com/gift-cards
        </a>
        .
      </p>

      <RelatedGuides current="/us/gift-cards" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
