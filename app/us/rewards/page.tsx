import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { midPrice } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell Rewards explained: 10 points per dollar on Hot, 11 on Fire!, a free item every 250 points, and points expire after 6 months. From official pages.";
  return pageMetadata({
    title: "Taco Bell Rewards — Free Item Every 250 Points",
    description,
    path: "/us/rewards",
    keywords: [
      "taco bell rewards",
      "taco bell rewards how it works",
      "taco bell points",
      "taco bell fire tier",
      "how many points for a free item taco bell",
      "do taco bell points expire",
    ],
  });
}

/**
 * Rewards explainer — informational only. Every programme fact comes from
 * Taco Bell's official rewards page (tacobell.com/rewards) and its
 * official Rewards FAQ, both read 13 Dec 2026. Reward-item prices are
 * computed from this site's verified menu data, checked 1 Jan 2027;
 * the Double Stacked Taco and the Medium Fountain Drink are not in
 * that data, so their value is Not verified. The Chicken Enchilada
 * Burrito entered the data in the 1 Jan 2027 check ($3.00, 370 cal).
 * No account features here: joining and redeeming happen in Taco Bell's
 * own app and website.
 */

const CHECKED = "December 13, 2026";
const PRICES_CHECKED = "January 1, 2027";

// Reward options as listed in Taco Bell's official Rewards FAQ for a
// 250-point reward. slug = this site's dish page, where the dish is in
// the verified menu data.
const HOT_REWARDS: Array<{ name: string; slug?: string }> = [
  { name: "Bean Burrito", slug: "bean-burrito" },
  { name: "Cheesy Bean & Rice Burrito", slug: "cheesy-bean-and-rice-burrito" },
  { name: "Chips & Nacho Cheese Sauce", slug: "chips-and-nacho-cheese-sauce" },
  { name: "Cinnamon Twists", slug: "cinnamon-twists" },
  { name: "Crunchy Taco", slug: "crunchy-taco" },
  { name: "Soft Taco", slug: "soft-taco" },
  { name: "Spicy Potato Soft Taco", slug: "spicy-potato-soft-taco" },
  { name: "Cheesy Fiesta Potatoes", slug: "cheesy-fiesta-potatoes" },
  { name: "Cheesy Roll Up", slug: "cheesy-roll-up" },
  { name: "Cheesy Toasted Breakfast Burrito Sausage", slug: "cheesy-toasted-breakfast-burrito-sausage" },
  { name: "Medium Fountain Drink" },
];

const FIRE_EXTRA_REWARDS: Array<{ name: string; slug?: string }> = [
  { name: "Seasoned Beef Chalupa Supreme", slug: "chalupa-supreme" },
  { name: "Nacho Cheese Doritos Locos Tacos", slug: "nacho-cheese-doritos-locos-tacos" },
  { name: "Cheesy Gordita Crunch", slug: "cheesy-gordita-crunch" },
  { name: "Chicken Enchilada Burrito", slug: "chicken-enchilada-burrito" },
  { name: "3-Cheese Chicken Flatbread Melt", slug: "3-cheese-chicken-flatbread-melt" },
  { name: "Double Stacked Taco" },
  { name: "Breakfast Quesadilla (Sausage)", slug: "breakfast-quesadilla-sausage" },
  { name: "MTN DEW Baja Blast Freeze (Regular)", slug: "mtn-dew-baja-blast-freeze" },
  { name: "Cinnabon Delights 2 Pack", slug: "cinnabon-delights-2-pack" },
];

function rewardRows(list: Array<{ name: string; slug?: string }>) {
  return list
    .map((r) => {
      const item = r.slug
        ? UNIQUE_MENU_ITEMS.find((i) => i.slug === r.slug)
        : undefined;
      return { ...r, item, value: item ? midPrice(item) : null };
    })
    .sort((a, b) => (b.value ?? -1) - (a.value ?? -1));
}

export default function RewardsPage() {
  const hotRows = rewardRows(HOT_REWARDS);
  const fireRows = rewardRows([...FIRE_EXTRA_REWARDS, ...HOT_REWARDS]);
  const bestHot = hotRows.find((r) => r.value != null);
  const bestFire = fireRows.find((r) => r.value != null);
  // Ties are real in the current data (two Hot items at $2.99, two Fire!
  // items at $6.49), so best value is reported as a tied set, computed.
  const bestHotTied =
    bestHot?.value != null ? hotRows.filter((r) => r.value === bestHot.value) : [];
  const bestFireTied =
    bestFire?.value != null ? fireRows.filter((r) => r.value === bestFire.value) : [];
  const chickenEnchilada = UNIQUE_MENU_ITEMS.find(
    (i) => i.slug === "chicken-enchilada-burrito",
  );
  // 250 points at 10 points per dollar = $25 of qualifying spend.
  const hotSpend = 250 / 10;
  const fireSpend = 250 / 11;

  const faqs = [
    {
      question: "How does Taco Bell Rewards work?",
      answer:
        "It is Taco Bell's loyalty programme. You earn points on eligible purchases made through your Taco Bell account — in the app, on tacobell.com, at a kiosk, or by scanning your receipt at the drive-thru or counter — and every 250 points earns a free reward item. Members also get early access to new products, Tuesday Drops offers, fan voting on future launches and limited-time passes, according to Taco Bell's official rewards page.",
    },
    {
      question: "How many points do I earn per dollar?",
      answer:
        "10 points per eligible dollar on the Hot tier, and 11 points per eligible dollar on the Fire! tier. Points are worked out on the order subtotal, excluding taxes, fees and discounts, so a $10 subtotal earns 100 points on Hot and 110 on Fire!. Points are not earned on merchandise, alcohol, charity donations, gift card purchases, taxes or fees.",
    },
    {
      question: "How many points do I need for a free item?",
      answer: `250 points, on either tier. At 10 points per dollar that is $${hotSpend} of qualifying spend on the Hot tier; at 11 points per dollar on Fire! it is about $${fireSpend.toFixed(2)}. You redeem in the Taco Bell app under My Rewards, one reward at a time.`,
    },
    {
      question: "What is the difference between Hot and Fire! tier?",
      answer:
        "Everyone starts on Hot: 10 points per dollar and a choice of 11 reward items plus a medium fountain drink. Earning 2,000 points in a calendar year promotes you to Fire!, where you earn 11 points per dollar and unlock extra, higher-value reward options such as the Cheesy Gordita Crunch and Chalupa Supreme, plus exclusive perks, events and giveaways. Fire! status lasts until the end of that calendar year plus one full calendar year after it.",
    },
    {
      question: "Do Taco Bell points expire?",
      answer:
        "Yes. Points expire 6 months after the calendar month in which you earned them, unless they are converted into a reward first — points earned on March 21 expire on October 1 in Taco Bell's own example. Once points become a reward, that reward expires on the 31st day after it is posted to your account if you do not redeem it.",
    },
    {
      question: "Can I earn points on delivery orders?",
      answer:
        "Yes on qualifying delivery orders placed through the Taco Bell app. Orders placed through a delivery partner's app — DoorDash, Uber Eats, Postmates or Grubhub are the examples Taco Bell gives — do not earn points.",
    },
    {
      question: "Which Taco Bell reward is the best value for 250 points?",
      answer:
        bestHot?.value != null && bestFire?.value != null
          ? `On reference prices checked ${PRICES_CHECKED}, the best-value verified Hot rewards are tied: ${bestHotTied
              .map((r) => `the ${r.name}`)
              .join(" and ")} at $${bestHot.value.toFixed(2)} each. On Fire!, the best-value verified rewards are also tied: ${bestFireTied
              .map((r) => `the ${r.name}`)
              .join(" and ")} at $${bestFire.value.toFixed(2)} each. The Medium Fountain Drink (Hot) and Double Stacked Taco (Fire!) have no verified price in this site's data, so they are not ranked. Prices vary by location.`
          : "Reward prices are not verified yet, so no best-value ranking is claimed.",
    },
    {
      question: "How do I join Taco Bell Rewards?",
      answer:
        "Joining happens on Taco Bell's own channels: download the Taco Bell app and create an account, or go to tacobell.com, choose Login, then Create An Account. Everyone who uses the app or website as a logged-in user is a member. This site is an independent guide and cannot create accounts, show balances or redeem rewards.",
    },
  ];

  const rewardTable = (
    rows: ReturnType<typeof rewardRows>,
    caption: string,
  ) => (
    <div
      className="mt-4 overflow-x-auto"
      tabIndex={0}
      role="region"
      aria-label={caption}
    >
      <table className="w-full min-w-[480px] border-collapse text-sm"><caption className="sr-only">Rewards tiers and points</caption>
        <thead>
          <tr className="border-b border-[#E7DED2] text-left text-[#6B6259]">
            <th scope="col" className="py-2.5 pr-3 font-semibold">Reward item (250 points)</th>
            <th scope="col" className="py-2.5 pr-3 text-right font-semibold">Reference price</th>
            <th scope="col" className="py-2.5 pr-3 text-right font-semibold">Value back on $25</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-b border-[#E7DED2] last:border-0">
              <td className="py-2.5 pr-3 font-semibold">
                {r.item ? (
                  <Link href={`/us/item/${r.item.slug}`} className="text-[#5E2B97] hover:underline">
                    {r.name}
                  </Link>
                ) : (
                  r.name
                )}
              </td>
              <td className="py-2.5 pr-3 text-right font-semibold">
                {r.item ? priceRangeLabel(r.item) : "Not verified"}
              </td>
              <td className="py-2.5 pr-3 text-right font-semibold">
                {r.value != null ? `${((r.value / hotSpend) * 100).toFixed(0)}%` : "Not verified"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/us" },
              { name: "Rewards", path: "/us/rewards" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Rewards" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell Rewards, explained</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell Rewards is the chain&apos;s loyalty programme: <strong>10 points per eligible
        dollar</strong> on the Hot tier, <strong>11 on Fire!</strong>, and a{" "}
        <strong>free item every 250 points</strong> — about ${hotSpend} of qualifying spend on
        Hot. Reaching <strong>2,000 points in a calendar year</strong> unlocks Fire! tier.
        Points expire 6 months after the month you earn them, so they are meant to be spent,
        not saved.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Programme details checked: {CHECKED} · Reward-item reference prices checked:{" "}
        {PRICES_CHECKED} · Sources: Taco Bell&apos;s official rewards page
        (tacobell.com/rewards) and official Rewards FAQ
      </p>

      <section aria-labelledby="tiers-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="tiers-heading" className="text-xl font-extrabold">Hot tier vs Fire! tier</h2>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Hot tier compared with Fire tier">
          <table className="w-full min-w-[480px] border-collapse text-sm"><caption className="sr-only">Rewards tiers and points</caption>
            <thead>
              <tr className="border-b border-[#E7DED2] text-left text-[#6B6259]">
                <th scope="col" className="py-2.5 pr-3 font-semibold"></th>
                <th scope="col" className="py-2.5 pr-3 font-semibold">Hot</th>
                <th scope="col" className="py-2.5 pr-3 font-semibold">Fire!</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#E7DED2]">
                <td className="py-2.5 pr-3 font-semibold">How you get it</td>
                <td className="py-2.5 pr-3">Everyone starts here</td>
                <td className="py-2.5 pr-3">Earn 2,000 points in a calendar year</td>
              </tr>
              <tr className="border-b border-[#E7DED2]">
                <td className="py-2.5 pr-3 font-semibold">Points per eligible $1</td>
                <td className="py-2.5 pr-3">10</td>
                <td className="py-2.5 pr-3">11</td>
              </tr>
              <tr className="border-b border-[#E7DED2]">
                <td className="py-2.5 pr-3 font-semibold">Spend for one 250-point reward</td>
                <td className="py-2.5 pr-3">${hotSpend} of qualifying subtotal</td>
                <td className="py-2.5 pr-3">About ${fireSpend.toFixed(2)} of qualifying subtotal</td>
              </tr>
              <tr className="border-b border-[#E7DED2]">
                <td className="py-2.5 pr-3 font-semibold">Reward choices</td>
                <td className="py-2.5 pr-3">11 items + a medium fountain drink</td>
                <td className="py-2.5 pr-3">The Hot list plus 9 extra items</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-semibold">Status length</td>
                <td className="py-2.5 pr-3">Until you reach Fire!</td>
                <td className="py-2.5 pr-3">Rest of that year + one full year</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Reaching Fire! takes 2,000 points. Earned entirely at the Hot rate, that is $200 of
          qualifying subtotal in one calendar year. Both tiers also get early access to new
          products, Tuesday Drops offers in the app, fan voting on future menu launches and
          limited-time passes such as the Nacho Fries Lover&apos;s Pass, per Taco Bell&apos;s
          rewards page. A birthday surprise is listed for both tiers in the official FAQ.
        </p>
      </section>

      <section aria-labelledby="earn-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="earn-heading" className="text-xl font-extrabold">How earning and redeeming work</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>Join on Taco Bell&apos;s own channels</strong> — the app or tacobell.com.
            A logged-in account is automatically a Rewards membership.
          </li>
          <li>
            <strong>Earn on eligible purchases through your account</strong>: app and website
            orders, kiosk orders where you enter your rewards email, and drive-thru or counter
            orders where you scan the barcode on your receipt (within 5 days of purchase).
            Points are based on the subtotal before taxes, fees and discounts, and can take up
            to 48 hours to appear.
          </li>
          <li>
            <strong>Every 250 points becomes a reward.</strong> Redeem in the app under My
            Rewards — one reward at a time, and only through the app, per the official FAQ.
          </li>
          <li>
            <strong>Mind the two expiry clocks.</strong> Points expire 6 months after the
            calendar month you earned them unless converted into a reward; an issued reward
            expires on the 31st day after it posts to your account.
          </li>
        </ol>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Points are not earned on merchandise, alcohol, charity donations,{" "}
          <Link href="/us/gift-cards" className="font-semibold text-[#5E2B97] hover:underline">
            gift card
          </Link>{" "}
          purchases, taxes or fees, and delivery orders only earn when placed through the Taco
          Bell app — not through DoorDash, Uber Eats, Postmates or Grubhub. Challenges in the
          app can add bonus points for orders that meet their requirements.
        </p>
      </section>

      <section aria-labelledby="hot-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="hot-heading" className="text-xl font-extrabold">
          What 250 points buys on Hot tier
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Every reward costs the same 250 points, so the best value is the most expensive item
          your tier allows. Prices below are this site&apos;s verified reference prices, checked{" "}
          {PRICES_CHECKED} (they vary by location), ranked highest first.
          {bestHot?.value != null
            ? ` On Hot, ${bestHotTied.map((r) => `the ${r.name}`).join(" and ")} tie for the most: about $${bestHot.value.toFixed(2)} of food for $${hotSpend} of qualifying spend. The Medium Fountain Drink has no verified price here, so it is not ranked.`
            : ""}
        </p>
        {rewardTable(hotRows, "Hot tier reward items ranked by reference price")}
      </section>

      <section aria-labelledby="fire-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="fire-heading" className="text-xl font-extrabold">
          What 250 points buys on Fire! tier
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Fire! keeps the whole Hot list and adds nine extra options. Prices are reference
          prices checked {PRICES_CHECKED}.
          {bestFire?.value != null
            ? ` The most valuable verified options tie: ${bestFireTied.map((r) => `the ${r.name}`).join(" and ")} at about $${bestFire.value.toFixed(2)} each.`
            : ""}{" "}
          {chickenEnchilada
            ? `The Chicken Enchilada Burrito is now in this site's verified menu data — ${priceRangeLabel(chickenEnchilada)} and ${chickenEnchilada.calories} calories, checked ${PRICES_CHECKED} — so it is ranked in the table. `
            : ""}
          Only one Fire! option, the Double Stacked Taco, is not in this site&apos;s verified
          menu data, so its value is shown as Not verified rather than estimated.
        </p>
        {rewardTable(fireRows, "Fire tier reward items ranked by reference price")}
      </section>

      <section aria-labelledby="worth-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="worth-heading" className="text-xl font-extrabold">Is it worth joining?</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          The maths is simple enough to judge for yourself. A reward every ${hotSpend} of
          qualifying spend, redeemed for one of the most valuable verified Hot items
          {bestHot?.value != null ? ` (about $${bestHot.value.toFixed(2)})` : ""}, returns
          roughly {bestHot?.value != null ? `${((bestHot.value / hotSpend) * 100).toFixed(0)}%` : "a few percent"}{" "}
          of what you spent — before counting Tuesday Drops and other member offers, which
          change often and are not valued here. The catch is the expiry clock: points earned
          in a month are gone 6 months later if they have not become a reward, so occasional
          visitors can lose points before reaching 250. If you order through the app anyway,
          the points are a genuine discount; if joining would change how often you order, the
          reward is worth less than the extra visits cost.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          For the menu itself — what the reward items cost and contain — start from the{" "}
          <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">
            full menu
          </Link>{" "}
          or the{" "}
          <Link href="/us/deals" className="font-semibold text-[#5E2B97] hover:underline">
            deals guide
          </Link>
          . To join or check a balance, use Taco Bell&apos;s own app or{" "}
          <a
            href="https://www.tacobell.com/rewards"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5E2B97] hover:underline"
          >
            tacobell.com/rewards
          </a>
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
        This is an independent reference guide, not affiliated with Taco Bell. Programme
        details are from Taco Bell&apos;s official rewards page and Rewards FAQ as read on{" "}
        {CHECKED}; Taco Bell can change the programme, and its own pages and terms are the
        authority. Reward-item prices are reference prices checked {PRICES_CHECKED} and vary
        by location.
      </p>

      <RelatedGuides current="/us/rewards" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
