import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell delivery is available in the US through the Taco Bell app and delivery partners. Fees and minimums vary by location.";
  return pageMetadata({
    title: "Taco Bell Delivery — Fees, Ordering & Pickup",
    description,
    path: "/us/delivery",
    keywords: [
      "taco bell delivery",
      "taco bell delivery near me",
      "taco bell delivery fee",
      "taco bell order online",
      "taco bell order app",
      "taco bell pickup",
    ],
  });
}

// Delivery facts below come from Taco Bell's own published pages, checked
// 26 November 2026:
// - Taco Bell's delivery page (tacobell.com/delivery): order on the Taco Bell
//   app — download the app, choose delivery, enter your address, pick your
//   items, then track your order in the app. The page also has an
//   "Or Order Delivery With Our Partners" section.
// - Taco Bell's own terms page (tacobell.com/legal/crispy-chicken-nuggets):
//   delivery orders can be placed on "the DoorDash, Uber Eats, Postmates or
//   Grubhub website or app" at "participating U.S. Taco Bell locations", and
//   "Prices may be higher than at restaurants. Prices and items may vary."
// Taco Bell publishes no national delivery fee, minimum order, delivery time
// or service area, so this page states no numbers — anything like that varies
// by location and partner and is marked as such.

export default function DeliveryPage() {
  const faqs = [
    {
      question: "Does Taco Bell deliver?",
      answer:
        "Yes. Taco Bell offers delivery in the US from participating locations, through the Taco Bell app and through delivery partners. Not every location delivers, so check your address in the app or on the official store locator first.",
    },
    {
      question: "How do I order Taco Bell delivery near me?",
      answer:
        "Open the Taco Bell app, choose delivery and enter your address — the app shows whether a nearby location delivers to you. You can also check a store's page on the official store locator, which lists whether that restaurant offers delivery.",
    },
    {
      question: "How much is the Taco Bell delivery fee?",
      answer:
        "There is no published national delivery fee. Fees, minimums and service charges vary by location and by delivery partner, and Taco Bell's own terms say prices may be higher than at restaurants and prices and items may vary. The exact fee for your order is shown in the app before you pay.",
    },
    {
      question: "Can I order Taco Bell online for pickup instead of delivery?",
      answer:
        "Yes. You can order ahead on the Taco Bell app or website and pick your order up at the restaurant instead of having it delivered. Pickup is the simplest option when delivery is not available at your address.",
    },
    {
      question: "Do I need the Taco Bell app to order delivery?",
      answer:
        "No. You can order delivery through the Taco Bell app, or through a delivery partner's own website or app — DoorDash, Uber Eats, Postmates or Grubhub, where they serve your area. The Taco Bell app is the only route that lets you track the order in Taco Bell's own app.",
    },
    {
      question: "Do I earn Taco Bell Rewards points on delivery orders?",
      answer:
        "Yes on qualifying delivery orders placed through the Taco Bell app. Orders placed through a delivery partner's app — DoorDash, Uber Eats, Postmates or Grubhub are the examples Taco Bell gives — do not earn points, per Taco Bell's official Rewards FAQ.",
    },
    {
      question: "What if Taco Bell delivery is not available at my address?",
      answer:
        "Try a different nearby store, since delivery depends on the individual restaurant and its delivery area. You can also try ordering through a delivery partner's app, or order ahead for pickup or drive-thru instead — check the store's hours on our hours page first.",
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
              { name: "Delivery", path: "/us/delivery" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Delivery" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">
        Taco Bell delivery: how to order, fees and pickup
      </h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell delivery is available in the US through Taco Bell&apos;s own ordering — the
        Taco Bell app and website — and through delivery partners. Availability, fees and
        minimum orders vary by location and by partner: there is no single national fee or
        delivery area. This page explains how to order, how to check whether delivery reaches
        your address, and what to do instead if it does not.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Last updated: {formatDate("2026-11-26")}
      </p>

      <section aria-labelledby="how-to-order-heading" className="mt-8">
        <h2 id="how-to-order-heading" className="text-2xl font-extrabold">
          How to order Taco Bell delivery
        </h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          Ordering through the Taco Bell app is the direct route. Taco Bell&apos;s own delivery
          page describes it in five steps:
        </p>
        <ol className="mt-2 max-w-3xl list-decimal space-y-1 pl-6 text-[#6B6259]">
          <li>Download the Taco Bell app.</li>
          <li>Choose delivery at the top of your app screen.</li>
          <li>Enter your address — exactly where the food should be delivered.</li>
          <li>Pick your items from the menu and start your order.</li>
          <li>Track your order in the app until it arrives.</li>
        </ol>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          You can also order Taco Bell online on the Taco Bell website. The steps above are from
          Taco Bell&apos;s own delivery page (
          <a
            href="https://www.tacobell.com/delivery"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5E2B97] hover:underline"
          >
            tacobell.com/delivery
          </a>
          ), checked 26 November 2026.
        </p>
      </section>

      <section aria-labelledby="partners-heading" className="mt-8">
        <h2 id="partners-heading" className="text-2xl font-extrabold">
          Taco Bell delivery partners
        </h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          As well as ordering in Taco Bell&apos;s own app, you can order Taco Bell delivery
          through a delivery partner&apos;s website or app. Taco Bell&apos;s own terms pages name
          four partners — <strong>DoorDash, Uber Eats, Postmates and Grubhub</strong> — for
          delivery orders at participating US Taco Bell locations (see{" "}
          <a
            href="https://www.tacobell.com/legal/crispy-chicken-nuggets"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5E2B97] hover:underline"
          >
            Taco Bell&apos;s terms page
          </a>
          , checked 26 November 2026). Which partners serve your address varies by location:
          a partner may list Taco Bell in one town and not in another, so check your address in
          the partner&apos;s app. Taco Bell&apos;s own delivery page also has a section titled
          “Or Order Delivery With Our Partners”.
        </p>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          One difference between the routes: qualifying delivery orders placed through the
          Taco Bell app earn{" "}
          <Link href="/us/rewards" className="font-semibold text-[#5E2B97] hover:underline">
            Rewards points
          </Link>
          , while orders through a partner&apos;s app do not. Feeding a group? The{" "}
          <Link href="/us/menu/party-packs" className="font-semibold text-[#5E2B97] hover:underline">
            party packs menu
          </Link>{" "}
          lists the shareable packs and group meals, with reference prices.
        </p>
      </section>

      <section aria-labelledby="fee-heading" className="mt-8">
        <h2 id="fee-heading" className="text-2xl font-extrabold">
          Taco Bell delivery fee
        </h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          The Taco Bell delivery fee is <strong>not verified</strong> as a single number, because
          Taco Bell publishes no national delivery fee. The fee, any minimum order and any
          service or small-order charges vary by location and by delivery partner, and are shown
          in the app before you pay. Taco Bell&apos;s own terms also warn that prices may be
          higher than at restaurants, and that prices and items may vary. This page gives no
          fee or minimum figure, because any number we printed would be a guess for your
          location. For ways to keep the total down, see our{" "}
          <Link href="/us/deals" className="font-semibold text-[#5E2B97] hover:underline">
            Taco Bell deals
          </Link>{" "}
          page.
        </p>
      </section>

      <section aria-labelledby="near-me-heading" className="mt-8">
        <h2 id="near-me-heading" className="text-2xl font-extrabold">
          Taco Bell delivery near me: how to check availability
        </h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          Delivery depends on the individual restaurant and whether your address falls inside
          its delivery area, so the only reliable check is for your own address:
        </p>
        <ol className="mt-2 max-w-3xl list-decimal space-y-1 pl-6 text-[#6B6259]">
          <li>
            Open the{" "}
            <a
              href="https://www.tacobell.com/locations"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#5E2B97] hover:underline"
            >
              Taco Bell store locator
            </a>{" "}
            and enter your city, state or postcode — or use “Use My Current Location”.
          </li>
          <li>
            Open your store&apos;s page: it lists the services that restaurant offers, including
            whether it offers delivery.
          </li>
          <li>
            Or enter your address in the Taco Bell app with delivery selected — the app will only
            show locations that deliver to you.
          </li>
        </ol>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          Delivery is only offered during the restaurant&apos;s own hours, so check the{" "}
          <Link href="/us/hours" className="font-semibold text-[#5E2B97] hover:underline">
            Taco Bell hours
          </Link>{" "}
          page if you are ordering late at night.
        </p>
      </section>

      <section aria-labelledby="pickup-heading" className="mt-8">
        <h2 id="pickup-heading" className="text-2xl font-extrabold">
          Taco Bell pickup: the alternative to delivery
        </h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          If delivery does not reach you, Taco Bell pickup is the straightforward alternative:
          order ahead on the Taco Bell app or website and collect your order at the restaurant,
          skipping the queue. You choose the items yourself — browse the{" "}
          <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">
            full Taco Bell menu
          </Link>{" "}
          first — and the{" "}
          <Link href="/us/breakfast-guide" className="font-semibold text-[#5E2B97] hover:underline">
            breakfast guide
          </Link>{" "}
          if you are ordering breakfast, which is served until 11:00 a.m. at participating
          locations. Pickup also works when a delivery partner does not cover your area.
        </p>
      </section>

      <section aria-labelledby="unavailable-heading" className="mt-8">
        <h2 id="unavailable-heading" className="text-2xl font-extrabold">
          What to do if Taco Bell delivery is unavailable
        </h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          If the app says delivery is not available at your address, try these in order: check
          a different nearby store on the official store locator, since each restaurant has its
          own delivery area; try ordering through a delivery partner&apos;s app, since partner
          coverage differs from Taco Bell&apos;s own delivery; or order ahead for pickup or use
          the drive-thru instead. If you are ordering late, confirm the store is still open on
          our{" "}
          <Link href="/us/hours" className="font-semibold text-[#5E2B97] hover:underline">
            hours page
          </Link>
          . Back to the{" "}
          <Link href="/us" className="font-semibold text-[#5E2B97] hover:underline">
            full Taco Bell menu
          </Link>
          .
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

      <p className="mt-3 max-w-3xl text-xs text-[#6B6259]">
        Sources: Taco Bell&apos;s delivery page (tacobell.com/delivery) and Taco Bell&apos;s
        terms page (tacobell.com/legal/crispy-chicken-nuggets), both checked 26 November 2026;
        Rewards points on delivery from Taco Bell&apos;s official Rewards FAQ, checked 13
        December 2026.
        Delivery is available at participating US locations only; fees, minimums and partner
        availability vary by location.
      </p>

      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">
        Delivery is available at participating locations only, and details vary by location and
        partner. We are not affiliated with Taco Bell. Please confirm with your local store.
      </p>

      <RelatedGuides current="/us/delivery" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
