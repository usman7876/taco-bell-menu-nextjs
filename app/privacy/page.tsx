import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for Taco Bell Menu Guide: what this site collects, how Google Analytics cookies work, the contact form, and how advertising may work.",
  path: "/privacy",
  keywords: ["privacy policy", "Taco Bell Menu Guide privacy"],
});

// BreadcrumbList matching the visible trail below (Home > Privacy Policy).
const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/us" },
  { name: "Privacy Policy", path: "/privacy" },
]);

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 leading-relaxed text-neutral-700">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Privacy Policy" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">Privacy Policy</h1>
      <p className="mt-2 text-sm text-neutral-600">Last updated: 29 December 2026</p>

      <p className="mt-6">
        Taco Bell Menu Guide is an independent informational website about the Taco Bell menu in the United States
        and the United Kingdom.
        This policy explains, in plain English, what information is collected when you use the site, and what is not.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">What we do not collect</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6">
        <li>
          <strong>No accounts.</strong> You do not need to register, sign in, or give us your name to browse the menu,
          check prices or read nutrition information.
        </li>
        <li>
          <strong>No orders or payments.</strong> This site does not take orders and does not collect payment details,
          delivery addresses or order history. We are not Taco Bell.
        </li>
        <li>
          <strong>No contact details from browsing.</strong> Simply reading pages does not ask you for an email
          address, phone number or any other personal detail.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">The contact form</h2>
      <p className="mt-3">
        The contact form opens your own email app with a message addressed to{" "}
        <a href="mailto:contact@tacobellmenuguide.com" className="font-medium text-[#5E2B97] hover:underline">
          contact@tacobellmenuguide.com
        </a>
        ; nothing is sent until you press send in your email app, and nothing you type is stored on this
        site&apos;s server. If you email us, we receive your email address and whatever you write, and we use it
        only to read and act on your message (for example, checking a correction report). Please do not send
        sensitive personal information — there is no need for it.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Cookies and analytics</h2>
      <p className="mt-3">
        This site uses <strong>Google Analytics</strong> (added 18 December 2026) to understand how visitors use the
        site — for example, which pages are read, how long visits last, and the country, device and browser visitors
        use. Google Analytics sets cookies in your browser to tell visits apart. The reports we see are aggregated
        statistics; we do not use analytics to identify you by name, and advertising features are not enabled. This
        site does not set advertising cookies and does not run advertising trackers.
      </p>
      <p className="mt-3">
        You can block or delete cookies in your browser settings, or opt out of Google Analytics with Google&apos;s{" "}
        <a
          href="https://tools.google.com/dlpage/gaoptout"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#5E2B97] hover:underline"
        >
          Analytics opt-out browser add-on
        </a>
        . The hosting provider may also keep basic server logs (for example, which pages were requested and when) for
        security and reliability, as most web hosts do.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Advertising</h2>
      <p className="mt-3">
        This site does not show ads today, and it does not set advertising cookies or run advertising trackers. If
        third-party advertising is added in the future — for example, Google AdSense — third-party vendors, including
        Google, may use cookies to serve ads based on your prior visits to this website or other websites.
        Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit
        to this site and/or other sites on the Internet.
      </p>
      <p className="mt-3">
        You may opt out of personalized advertising by visiting{" "}
        <a
          href="https://www.google.com/settings/ads"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#5E2B97] hover:underline"
        >
          Google Ads Settings
        </a>{" "}
        and/or{" "}
        <a
          href="https://www.aboutads.info/choices"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#5E2B97] hover:underline"
        >
          www.aboutads.info/choices
        </a>
        . This policy will be updated before any advertising goes live, and the update will be dated above. If
        advertising is added, visitors in the European Economic Area and the United Kingdom will be asked for
        consent through a Google-certified consent management platform before personalized ads are served, as Google
        requires.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Links to other websites</h2>
      <p className="mt-3">
        Some pages link to other websites, such as Taco Bell&apos;s official site or nutrition pages. Those sites have
        their own privacy policies, which we do not control. This policy applies only to Taco Bell Menu Guide.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Children</h2>
      <p className="mt-3">
        This site is a general reference guide. It does not knowingly collect personal information from children, and
        it asks nobody for personal information in order to browse.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Changes to this policy</h2>
      <p className="mt-3">
        If this policy changes, the new version will be posted on this page with a new “last updated” date. If
        advertising is added or how messages are handled changes, that will be stated here first.
      </p>

      <h2 className="mt-8 text-xl font-bold text-neutral-900">Contact</h2>
      <p className="mt-3">
        Questions about this policy can be emailed to{" "}
        <a href="mailto:contact@tacobellmenuguide.com" className="font-medium text-[#5E2B97] hover:underline">
          contact@tacobellmenuguide.com
        </a>{" "}
        or raised through the{" "}
        <a href="/contact" className="font-medium text-[#5E2B97] hover:underline">
          contact page
        </a>
        .
      </p>
      <div className="mt-8 border-t border-neutral-200 pt-4">
        <ReviewedBy />
      </div>
    </article>
  );
}
