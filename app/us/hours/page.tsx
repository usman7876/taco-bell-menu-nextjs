import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell opening and closing times, drive-thru hours and breakfast until 11:00 a.m. — plus how to check your local store. Hours vary by location.";
  return pageMetadata({
    title: "Taco Bell Hours — Open, Close & Breakfast Until 11am",
    description,
    path: "/us/hours",
    keywords: [
      "Taco Bell hours",
      "taco bell hours today",
      "taco bell open late",
      "taco bell drive thru hours",
      "taco bell closing time",
      "taco bell opening time",
    ],
  });
}

// Example hours taken from Taco Bell's own official store pages
// (locations.tacobell.com), checked 26 November 2026. These are examples
// from real stores, not national hours — Taco Bell publishes no single
// opening or closing time, and hours vary by location.
const EXAMPLE_STORES: Array<{
  store: string;
  driveThru: string;
  dineIn: string;
}> = [
  { store: "Amityville, NY — 810 Broadway", driveThru: "Open 24 hours", dineIn: "6:00 AM – 2:00 AM" },
  { store: "San Diego, CA — 2626 El Cajon Blvd", driveThru: "Open 24 hours", dineIn: "9:00 AM – 2:00 AM" },
  { store: "Cartersville, GA — 898 Joe Frank Harris Blvd", driveThru: "Open 24 hours", dineIn: "7:00 AM – 12:00 AM" },
  { store: "Stockton, CA — 2407 West March Lane", driveThru: "Open 24 hours", dineIn: "8:00 AM – 9:00 PM" },
  { store: "Orlando, FL — 11893 E Colonial Dr", driveThru: "Open 24 hours", dineIn: "9:00 AM – 12:00 AM" },
  { store: "Vallejo, CA — 2033 Solano Avenue", driveThru: "Open 24 hours", dineIn: "8:00 AM – 9:00 PM" },
  { store: "Phoenix, AZ — 2430 E. Beardsley Rd", driveThru: "Open 24 hours", dineIn: "7:00 AM – 11:00 PM" },
  { store: "Modesto, CA — 1241 Standiford", driveThru: "Open 24 hours", dineIn: "7:00 AM – 11:00 PM" },
];

export default function HoursPage() {
  const faqs = [
    {
      question: "What time does Taco Bell open?",
      answer:
        "There is no single opening time — hours vary by location. On the official Taco Bell store pages we checked, dining rooms opened between 6:00 AM and 9:00 AM. Check the official store locator for your local restaurant's opening time.",
    },
    {
      question: "What time does Taco Bell close?",
      answer:
        "There is no single closing time. In the official store pages we checked, dining rooms closed between 9:00 PM and 2:00 AM, and many drive-thrus were open 24 hours. Check the official store locator for your local restaurant's closing time.",
    },
    {
      question: "Is Taco Bell open late?",
      answer:
        "Yes, many locations are. “Open Late” is a service listed on Taco Bell's own store pages, and many drive-thrus stay open until 2:00 AM, 3:00 AM or 4:00 AM — or run 24 hours. Hours vary by location, so check the official store locator before a late-night trip.",
    },
    {
      question: "Is Taco Bell open 24 hours?",
      answer:
        "Some locations are. In the eight official store pages we checked, every drive-thru was listed as open 24 hours, while the dining rooms closed earlier. Not every Taco Bell is open 24 hours, so check the official store locator for your store.",
    },
    {
      question: "What time does Taco Bell start serving breakfast?",
      answer:
        "There is no single national breakfast start time — Taco Bell does not publish one, and start times vary by restaurant. In the eight official store pages we checked, dining rooms opened between 6:00 AM and 9:00 AM, which shows how much opening times differ; breakfast itself is served until 11:00 a.m. at participating locations. Check the official store locator for your local restaurant's hours.",
    },
    {
      question: "What time does Taco Bell stop serving breakfast?",
      answer:
        "Breakfast is served until 11:00 a.m. at participating locations, according to Taco Bell's own announcement. Hours can vary by restaurant, so confirm with your local Taco Bell if you are cutting it close.",
    },
    {
      question: "Is Taco Bell open on Thanksgiving or Christmas?",
      answer:
        "Most Taco Bell locations are closed on Thanksgiving, according to Taco Bell's website — hours vary by location, so check the official store locator. Christmas Day hours are not verified: Taco Bell does not publish a national Christmas schedule, so confirm with your local store.",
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
              { name: "Hours", path: "/us/hours" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Hours" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">
        Taco Bell hours: opening, closing, drive-thru and breakfast times
      </h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell hours vary by location — there is no single opening or closing time for every
        restaurant. Many drive-thrus are open 24 hours, dining rooms usually open between 6:00 AM
        and 9:00 AM and close between 9:00 PM and 2:00 AM, and breakfast is served until 11:00 a.m.
        at participating locations. Use the official store locator below to check your local store.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Last updated: {formatDate("2026-11-26")}
      </p>

      <section aria-labelledby="typical-heading" className="mt-8">
        <h2 id="typical-heading" className="text-2xl font-extrabold">
          Taco Bell hours: what is typical
        </h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          Taco Bell does not publish one national schedule. What follows is the pattern from
          Taco Bell&apos;s own official store pages — it shows how much hours can differ from one
          restaurant to another, and why your local store&apos;s hours are the only ones that
          count.
        </p>
        <div className="mt-4 overflow-x-auto rounded-md border border-[#E7DED2] bg-white" tabIndex={0} role="region" aria-label="Example Taco Bell store hours">
          <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">Example store opening hours</caption>
            <thead>
              <tr className="border-b border-[#E7DED2]">
                <th scope="col" className="px-4 py-3 font-bold">Example store</th>
                <th scope="col" className="px-4 py-3 font-bold">Drive-thru hours</th>
                <th scope="col" className="px-4 py-3 font-bold">Dine-in hours</th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLE_STORES.map((store) => (
                <tr key={store.store} className="border-b border-[#E7DED2] last:border-b-0">
                  <td className="px-4 py-2.5 font-semibold">{store.store}</td>
                  <td className="px-4 py-2.5">{store.driveThru}</td>
                  <td className="px-4 py-2.5">{store.dineIn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[#6B6259]">
          Hours as listed on each store&apos;s official page at locations.tacobell.com, checked
          26 November 2026. These are examples, not national hours — hours can change, so confirm
          with the store.
        </p>
      </section>

      <section aria-labelledby="drive-thru-heading" className="mt-8">
        <h2 id="drive-thru-heading" className="text-2xl font-extrabold">Drive-thru hours</h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          The drive-thru often stays open later than the dining room. In all eight official store
          pages we checked, the drive-thru was listed as open 24 hours, while the dining rooms in
          the same stores closed between 9:00 PM and 2:00 AM. That does not mean every Taco Bell
          drive-thru is open 24 hours — some close earlier, and hours vary by location.
        </p>
      </section>

      <section aria-labelledby="breakfast-heading" className="mt-8">
        <h2 id="breakfast-heading" className="text-2xl font-extrabold">Breakfast hours</h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          Breakfast is served until <strong>11:00 a.m. at participating locations</strong> — that
          is Taco Bell&apos;s own stated time. Breakfast start times are not published nationally
          and vary by restaurant; on the official store pages we checked, dining rooms opened
          between 6:00 AM and 9:00 AM. See the{" "}
          <Link href="/us/menu/breakfast" className="font-semibold text-[#5E2B97] hover:underline">
            Taco Bell breakfast menu
          </Link>{" "}
          for all 12 breakfast dishes with prices and calories, and the{" "}
          <Link href="/us/breakfast-guide" className="font-semibold text-[#5E2B97] hover:underline">
            breakfast guide
          </Link>{" "}
          for the cheapest and lightest breakfast picks.
        </p>
      </section>

      <section aria-labelledby="late-night-heading" className="mt-8">
        <h2 id="late-night-heading" className="text-2xl font-extrabold">
          Late-night and 24-hour locations
        </h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          Many Taco Bell locations are open late. “Open Late” is a service Taco Bell lists on its
          own store pages, and nearby stores on those pages commonly show closing times of 2:00 AM,
          3:00 AM, 4:00 AM or later — with some drive-thrus open 24 hours. There is no published
          national list of 24-hour locations, so the official store locator is the way to find one
          near you: search your city and look for the “Open 24 Hours” or “Open Late” labels on the
          store page.
        </p>
      </section>

      <section aria-labelledby="holiday-heading" className="mt-8">
        <h2 id="holiday-heading" className="text-2xl font-extrabold">Holiday hours</h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          Taco Bell does not publish one national holiday schedule, and holiday hours vary by
          restaurant. Most Taco Bell locations are closed on Thanksgiving, according to Taco
          Bell&apos;s website — hours vary by location, so check the official store locator.
          Christmas Day hours are <strong>not verified</strong>: no national Christmas schedule is
          published, so please confirm with your local store before traveling.
        </p>
      </section>

      <section aria-labelledby="check-heading" className="mt-8">
        <h2 id="check-heading" className="text-2xl font-extrabold">
          How to check your local Taco Bell&apos;s hours
        </h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          The only reliable way to check a specific store&apos;s hours is Taco Bell&apos;s own
          store locator:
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
          <li>Open your store&apos;s page to see its drive-thru and dine-in hours for today.</li>
          <li>
            The store page also shows whether the restaurant offers drive-thru, delivery,
            breakfast and late-night hours.
          </li>
        </ol>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          Ordering in instead? See our{" "}
          <Link href="/us/delivery" className="font-semibold text-[#5E2B97] hover:underline">
            Taco Bell delivery guide
          </Link>{" "}
          for how to order, fees and pickup. Back to the{" "}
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

      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">
        Hours vary by location and change often. We are not affiliated with Taco Bell. Please
        confirm with your local store.
      </p>

      <RelatedGuides current="/us/hours" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
