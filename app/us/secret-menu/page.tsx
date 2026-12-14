import type { Metadata } from "next";
import Link from "next/link";
import { getItemBySlug } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, priceRangeLabel, caloriesLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "There is no official Taco Bell secret menu. These customization ideas use only real menu items and listed options — with how to order each one.";
  return pageMetadata({
    title: "Taco Bell Secret Menu — Items, Hacks & How to Order",
    description,
    path: "/us/secret-menu",
    keywords: [
      "taco bell secret menu",
      "taco bell secret menu items",
      "taco bell secret menu hacks",
      "taco bell how to order secret menu",
      "taco bell menu hacks",
      "taco bell cheesarito",
      "taco bell enchirito",
      "taco bell superman burrito",
      "taco bell hulk burrito",
      "cheesarito",
      "enchirito",
    ],
  });
}

// Every entry below is built ONLY from a real menu item and the
// customization options listed for that item in the site's menu data.
// "Order it like this" quotes those listed options. Anything Taco Bell
// does not list as an option for that item is not included. Prices and
// calories shown are for the standard build only — a customized item's
// price and calories are "Not verified" unless the page says otherwise.
const ENTRIES: Array<{
  title: string;
  baseSlugs: string[];
  order: string;
  note: string;
}> = [
  {
    title: "Veggie Supreme Taco",
    baseSlugs: ["crunchy-taco", "soft-taco"],
    order:
      "Order a Crunchy Taco or a Soft Taco, swap the beef for black beans, and add sour cream and tomatoes (Supreme).",
    note: "Both the black-bean swap and the Supreme add-on are listed customizations for both tacos.",
  },
  {
    title: "Fresco Crunchwrap",
    baseSlugs: ["crunchwrap-supreme"],
    order:
      "Order a Crunchwrap Supreme Fresco style — the cheese and sauces are replaced with pico de gallo. You can also swap the beef for black beans or for chicken, both listed options for this item.",
    note: "Fresco style is a listed customization for the Crunchwrap Supreme.",
  },
  {
    title: "Fresco Burrito Supreme (veggie)",
    baseSlugs: ["burrito-supreme"],
    order:
      "Order a Burrito Supreme, swap the beef for black beans, and ask for Fresco style.",
    note: "Both the black-bean swap and Fresco style are listed customizations for the Burrito Supreme.",
  },
  {
    title: "Guacamole Nacho Fries",
    baseSlugs: ["nacho-fries"],
    order:
      "Order Nacho Fries and swap the nacho cheese sauce for guacamole.",
    note: "That swap is listed for regular Nacho Fries only — Large Nacho Fries does not list it.",
  },
  {
    title: "Supreme Doritos Locos Taco",
    baseSlugs: ["nacho-cheese-doritos-locos-tacos"],
    order:
      "Order Nacho Cheese Doritos Locos Tacos and add sour cream and tomatoes (Supreme).",
    note: "The Supreme add-on is a listed customization for this taco.",
  },
  {
    title: "Baja Blast Freeze / Dirty Baja Blast",
    baseSlugs: ["mtn-dew-baja-blast"],
    order:
      "Order a MTN DEW Baja Blast and ask to make it a Freeze, or make it a dirty soda.",
    note: "Both “Make it a Freeze” and “Make it a dirty soda” are listed customizations for Baja Blast.",
  },
  {
    title: "Jalapeño Cheesy Roll Up",
    baseSlugs: ["cheesy-roll-up"],
    order: "Order a Cheesy Roll Up and add creamy jalapeño sauce.",
    note: "Adding creamy jalapeño sauce is a listed customization for the Cheesy Roll Up.",
  },
  {
    title: "Build Your Own Luxe Cravings Box",
    baseSlugs: ["build-your-own-luxe-cravings-box"],
    order:
      "Order the Build Your Own Luxe Cravings Box and pick a specialty, a classic, a side and a drink.",
    note: "Those four picks are the box's own listed options — it is Taco Bell's build-your-own box, not an invented item.",
  },
];

// The four famous named builds. These names are FAN-MADE — Taco Bell
// publishes no secret menu and none of these is an official menu item.
// Each build starts from a real menu item below, and the "order it like
// this" text describes the components to ask for. Additions that are not
// listed customizations for the base item in the site's menu data are
// flagged as such in the note: the restaurant may or may not be able to
// make them. Prices and calories shown are for the standard build only —
// a customized build's price and calories are "Not verified".
const NAMED_BUILDS: Array<{
  name: string;
  what: string;
  order: string;
  note: string;
  baseSlugs: string[];
}> = [
  {
    name: "Cheesarito",
    what: "A soft flour tortilla filled with melted cheese and taco sauce, with scallions. A fan favourite from Taco Bell's early years — it is not on the official menu.",
    order:
      "Order a Cheesy Roll Up and ask for taco sauce. The Cheesy Roll Up is a grilled flour tortilla with a melted three-cheese blend, the closest item on the menu. Do not order it by the name “Cheesarito” — staff may not know it.",
    note: "Taco sauce and scallions are not listed customizations for the Cheesy Roll Up in the site's menu data, so whether the restaurant can add them varies. The price and calories below are for the standard Cheesy Roll Up only.",
    baseSlugs: ["cheesy-roll-up"],
  },
  {
    name: "Enchirito",
    what: "A soft flour tortilla filled with seasoned beef, beans and onions, topped with red sauce and melted cheese, served in a tray. It used to be a real Taco Bell item years ago, but it is not on the current official menu — our 1 December 2026 check of tacobell.com did not list it. Some other sites say it is back, but we could not verify that.",
    order:
      "Order a Burrito Supreme and ask for no lettuce, tomatoes or sour cream, with extra red sauce and cheese on top. The Burrito Supreme already has seasoned beef, refried beans, red sauce, onions and cheddar — the Enchirito is that filling, served open with the sauce and cheese on top instead of wrapped with the rest. Do not order it by the name “Enchirito” — staff may not know it.",
    note: "Extra red sauce and cheese on top are not listed customizations for the Burrito Supreme in the site's menu data, so ask at the counter and expect it to vary by restaurant. The price and calories below are for the standard Burrito Supreme only.",
    baseSlugs: ["burrito-supreme"],
  },
  {
    name: "Superman Burrito",
    what: "A Burrito Supreme loaded with everything — extra beef, potatoes, guacamole, sour cream and extra cheese. The name is fan-made; it is not on the official menu.",
    order:
      "Order a Burrito Supreme and ask for extra beef, potatoes, guacamole and extra cheese. The Burrito Supreme already comes with seasoned beef, refried beans, red sauce, lettuce, tomatoes, onions, cheddar and sour cream — the Superman is that burrito with more of everything added. Do not order it by the name “Superman Burrito” — staff may not know it.",
    note: "Extra beef, potatoes and guacamole are not listed customizations for the Burrito Supreme in the site's menu data, although potatoes (Spicy Potato Soft Taco) and guacamole (Nachos BellGrande) are both on the menu. Ask at the counter; whether a restaurant can add them varies. The price and calories below are for the standard Burrito Supreme only.",
    baseSlugs: ["burrito-supreme"],
  },
  {
    name: "Hulk Burrito",
    what: "A Bean Burrito with guacamole added — the green filling is what gives it the “Hulk” name. The name is fan-made; it is not on the official menu.",
    order:
      "Order a Bean Burrito and ask to add guacamole. The Bean Burrito is refried beans, red sauce, diced onions and cheddar in a flour tortilla. Do not order it by the name “Hulk Burrito” — staff may not know it.",
    note: "Guacamole is not a listed customization for the Bean Burrito in the site's menu data — it is listed as a swap on Nacho Fries and as an ingredient on Nachos BellGrande — so whether a restaurant can add it varies. The price and calories below are for the standard Bean Burrito only.",
    baseSlugs: ["bean-burrito"],
  },
];

export default function SecretMenuPage() {
  const faqs = [
    {
      question: "Is there a real Taco Bell secret menu?",
      answer:
        "No. Taco Bell publishes no official secret menu, and there is no hidden list of items to ask for by name. What people call the “secret menu” is customization: ordering a real menu item with a change Taco Bell already offers, such as Fresco style or swapping beef for black beans. Every idea on this page is built that way, from a real item and its listed customization options.",
    },
    {
      question: "How do I order from the secret menu?",
      answer:
        "Do not ask for the idea by a made-up name — the restaurant will not know it. Order the base item by its real name, then ask for the change: for example, order a Crunchy Taco, swap the beef for black beans, and add sour cream and tomatoes (Supreme). The same changes can usually be made through the customizer on tacobell.com or in the app.",
    },
    {
      question: "Do secret menu items cost more?",
      answer:
        "Not verified. Customizations can change the price, and Taco Bell publishes no price for a customized build — the prices on this page are for the standard build only. The exact price is shown in the app or at the counter before you pay.",
    },
    {
      question: "Do the calories change when I customize an item?",
      answer:
        "Yes, they can — removing cheese and sauces usually lowers the calories, and adding sauces or swapping proteins changes them too. Taco Bell publishes calories for the standard build only, so the calories of a customized item are Not verified on this site. The standard build's calories are shown for each idea below.",
    },
    {
      question: "What is a Cheesarito?",
      answer:
        "A Cheesarito is a fan-named custom order: a soft flour tortilla filled with melted cheese and taco sauce, with scallions. It is not on the official Taco Bell menu. The closest item on the menu is the Cheesy Roll Up, so order a Cheesy Roll Up and ask for taco sauce — and do not use the name “Cheesarito”, as staff may not know it.",
    },
    {
      question: "Is the Enchirito back on the Taco Bell menu?",
      answer:
        "Not that we could verify. Our 1 December 2026 check of tacobell.com did not list the Enchirito, although some other sites say it has returned. Treat it as a custom order, not a menu item: order a Burrito Supreme with no lettuce, tomatoes or sour cream, with extra red sauce and cheese on top.",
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
              { name: "Secret Menu", path: "/us/secret-menu" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Secret Menu" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell secret menu</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        There is <strong>no official Taco Bell secret menu</strong> — Taco Bell publishes no
        hidden list of items. The ideas below are customization combinations only: each one starts
        from a real menu item and uses only the customization options listed for that item in the
        site&apos;s menu data. Nothing here is an invented dish, and nothing is ordered by a
        made-up name.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">Last updated: {formatDate("2026-12-01")}</p>

      <section aria-labelledby="note-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="note-heading" className="text-xl font-extrabold">Before you order</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#232323]">
          <li>
            Order the base item by its real name, then ask for the change — for example
            “Crunchy Taco, swap the beef for black beans”.
          </li>
          <li>
            Prices and calories shown are for the <strong>standard build only</strong>.
            Customization changes both, and the customized price and calories are{" "}
            <strong>Not verified</strong> — Taco Bell publishes no figures for customized builds.
          </li>
          <li>
            Availability varies by restaurant, and some customizations may not be offered at every
            location. See{" "}
            <Link href="/us/customise" className="font-semibold text-[#5E2B97] hover:underline">
              how to customize
            </Link>{" "}
            for what each option means.
          </li>
        </ul>
      </section>

      <section aria-labelledby="ideas-heading" className="mt-8">
        <h2 id="ideas-heading" className="text-2xl font-extrabold">The ideas</h2>
        <div className="mt-4 space-y-4">
          {ENTRIES.map((entry) => {
            const bases = entry.baseSlugs
              .map((slug) => getItemBySlug(slug))
              .filter((item): item is NonNullable<typeof item> => item != null);
            return (
              <article
                key={entry.title}
                className="rounded-md border border-[#E7DED2] bg-white p-5"
              >
                <h3 className="text-lg font-bold">{entry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#232323]">{entry.order}</p>
                <p className="mt-2 text-sm text-[#6B6259]">{entry.note}</p>
                {bases.length > 0 ? (
                  <dl className="mt-3 space-y-1 text-sm">
                    {bases.map((item) => (
                      <div key={item.slug} className="flex flex-wrap gap-x-2">
                        <dt className="font-semibold text-[#6B6259]">Standard build:</dt>
                        <dd>
                          <Link
                            href={`/us/item/${item.slug}`}
                            className="font-semibold text-[#5E2B97] hover:underline"
                          >
                            {item.name}
                          </Link>{" "}
                          — {priceRangeLabel(item)}, {caloriesLabel(item)}
                        </dd>
                      </div>
                    ))}
                    <div className="flex flex-wrap gap-x-2">
                      <dt className="font-semibold text-[#6B6259]">Customized build:</dt>
                      <dd>Price and calories Not verified.</dd>
                    </div>
                  </dl>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="named-heading" className="mt-8">
        <h2 id="named-heading" className="text-2xl font-extrabold">Famous named builds</h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          These four names are the ones people search for when they look up the secret menu.
          They are <strong>fan names, not Taco Bell items</strong> — none of them is on the
          official menu, and staff may not know the name. Each one starts from a real menu item
          below: order the base item by its real name, then ask for the build described. Where
          an addition is not a listed customization for the base item in the site&apos;s menu
          data, the note says so — the restaurant may or may not be able to make it that way.
          Prices and calories shown are for the standard build only; the customized build is{" "}
          <strong>Not verified</strong>.
        </p>
        <div className="mt-4 space-y-4">
          {NAMED_BUILDS.map((build) => {
            const bases = build.baseSlugs
              .map((slug) => getItemBySlug(slug))
              .filter((item): item is NonNullable<typeof item> => item != null);
            return (
              <article
                key={build.name}
                className="rounded-md border border-[#E7DED2] bg-white p-5"
              >
                <h3 className="text-lg font-bold">{build.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#232323]">{build.what}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#232323]">{build.order}</p>
                <p className="mt-2 text-sm text-[#6B6259]">{build.note}</p>
                {bases.length > 0 ? (
                  <dl className="mt-3 space-y-1 text-sm">
                    {bases.map((item) => (
                      <div key={item.slug} className="flex flex-wrap gap-x-2">
                        <dt className="font-semibold text-[#6B6259]">Standard build:</dt>
                        <dd>
                          <Link
                            href={`/us/item/${item.slug}`}
                            className="font-semibold text-[#5E2B97] hover:underline"
                          >
                            {item.name}
                          </Link>{" "}
                          — {priceRangeLabel(item)}, {caloriesLabel(item)}
                        </dd>
                      </div>
                    ))}
                    <div className="flex flex-wrap gap-x-2">
                      <dt className="font-semibold text-[#6B6259]">Customized build:</dt>
                      <dd>Price and calories Not verified.</dd>
                    </div>
                  </dl>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="more-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="more-heading" className="text-xl font-extrabold">Make your own</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Any main with listed customizations can be the start of your own combination — swap the
          protein, order it Fresco style, or add a sauce that is listed for that item. The{" "}
          <Link href="/us/customise" className="font-semibold text-[#5E2B97] hover:underline">
            customize guide
          </Link>{" "}
          explains every option, the{" "}
          <Link href="/us/menu/combos" className="font-semibold text-[#5E2B97] hover:underline">
            combos menu
          </Link>{" "}
          shows the boxes you can build from, and{" "}
          <Link href="/us/guides" className="font-semibold text-[#5E2B97] hover:underline">
            all guides
          </Link>{" "}
          lists every ranking and guide on this site.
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
        Sources: every idea on this page is built only from a real menu item and the customization
        options listed for that item on this site, checked against Taco Bell&apos;s own menu at
        tacobell.com — menu data last verified 26 November 2026. The named builds were added 1
        December 2026. Taco Bell publishes no official secret menu, so there is no official
        source for these combinations; prices and calories shown are for the standard build only.
      </p>

      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">
        This is an independent reference guide, not affiliated with Taco Bell. There is no
        official secret menu — these are customization ideas, and prices and calories change with
        the customization. Confirm with the restaurant before ordering.
      </p>

      <RelatedGuides current="/us/secret-menu" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
