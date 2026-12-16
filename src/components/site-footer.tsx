import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { withEmphasis } from "@/src/components/emphasis";
import { FooterWordmark } from "@/src/components/motion/footer-wordmark";
import { Reveal } from "@/src/components/motion/reveal";
import { Roll } from "@/src/components/motion/roll";
import { SplitHeading } from "@/src/components/motion/split-heading";
import { Wordmark } from "@/src/components/wordmark";
import { DEMO_CONTACT, FIRM_NAME } from "@/src/config/site";

const footerColumns = [
  {
    title: "Buy",
    links: [
      { label: "Businesses for sale", href: "/businesses-for-sale" },
      { label: "Buyer criteria", href: "/businesses-for-sale#buyer-criteria" },
      { label: "Franchise opportunities", href: "/franchise-opportunities" },
    ],
  },
  {
    title: "Sell",
    links: [
      { label: "Sell a business", href: "/sell-a-business" },
      { label: "Request a valuation", href: "/sell-a-business" },
    ],
  },
  {
    title: "Advisory",
    links: [
      { label: "Commercial real estate", href: "/commercial-real-estate" },
      { label: "Investor visas", href: "/investor-visas" },
      { label: "About", href: "/about" },
    ],
  },
];

const linkClass =
  "text-mist hover:text-sand focus-visible:outline-brass inline-flex min-h-11 items-center gap-1.5 rounded-sm text-[0.95rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-9";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-sand pb-24 sm:pb-0">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 sm:px-8 lg:px-10 lg:pt-28">
        <div className="border-line-dark grid gap-10 border-b pb-16 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <SplitHeading as="p" className="type-h2 text-sand max-w-3xl">
            {withEmphasis("Discreet advice for owners ready for what’s *next*.")}
          </SplitHeading>
          <Reveal after={0.2} className="flex flex-col items-start gap-4 lg:items-end">
            <Link
              className="bg-brass text-ink hover:bg-[#c29b58] focus-visible:outline-brass inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
              data-magnetic
              href="/sell-a-business"
              prefetch={false}
            >
              <Roll>Request a valuation</Roll>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-[1.2fr_2fr]">
          <div>
            <Link
              aria-label={`${FIRM_NAME} home`}
              className="focus-visible:outline-brass inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
              href="/"
            >
              <Wordmark tone="light" />
            </Link>
            <p className="text-mist mt-6 max-w-sm leading-7">
              Independent business and commercial advisory for owners, buyers,
              and investors across Southwest Florida.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-10 lg:grid-cols-4"
          >
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="label-mono text-brass">{column.title}</h2>
                <ul className="mt-4 space-y-1">
                  {column.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link className={linkClass} href={link.href} prefetch={false}>
                        <Roll>{link.label}</Roll>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="label-mono text-brass">Contact</h2>
              <address className="mt-4 space-y-1 not-italic">
                <p className="text-mist flex min-h-11 items-center text-[0.95rem] sm:min-h-9">
                  {DEMO_CONTACT.location}
                </p>
                <p>
                  <a className={linkClass} href={DEMO_CONTACT.phoneHref}>
                    <Roll>{DEMO_CONTACT.phone}</Roll>
                  </a>
                </p>
                <p>
                  <a className={linkClass} href={`mailto:${DEMO_CONTACT.email}`}>
                    <Roll>{DEMO_CONTACT.email}</Roll>
                  </a>
                </p>
                <p>
                  <Link className={linkClass} href="/contact" prefetch={false}>
                    <Roll>Contact form</Roll>
                  </Link>
                </p>
              </address>
            </div>
          </nav>
        </div>
      </div>

      <FooterWordmark />

      <div className="border-line-dark border-t">
        <div className="text-mist mx-auto max-w-[1440px] space-y-3 px-5 py-8 text-xs leading-5 sm:px-8 lg:px-10">
          <p className="max-w-4xl">
            <span className="text-sand font-medium">Concept demo.</span>{" "}
            Featured listings, transaction examples, performance metrics, and
            testimonials are illustrative and do not represent verified client
            engagements or current opportunities. All listings, figures and
            testimonials on this site are sample content for demonstration.
            Contact details are sample details.
          </p>
          <p>
            Photos: Unsplash (
            <Link
              className="text-sand hover:text-brass focus-visible:outline-brass rounded-sm underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
              href="/credits"
              prefetch={false}
            >
              see credits
            </Link>
            )
          </p>
          <div className="flex flex-col gap-1 md:flex-row md:justify-between">
            <p>© {FIRM_NAME}, a fictional demo firm.</p>
            <p>
              Confidentiality is respected. Past results do not guarantee future
              outcomes.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
