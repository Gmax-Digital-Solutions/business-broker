import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Anchor,
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronRight,
  LockKeyhole,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import { ListingCard } from "@/app/businesses-for-sale/listing-card";
import { BuyerCriteriaForm } from "@/app/businesses-for-sale/lead-forms";
import { Reveal } from "@/src/components/motion/reveal";
import { SampleBadge } from "@/src/components/sample-badge";
import { getSampleImage } from "@/src/lib/sample-images";
import { SplitHeading } from "@/src/components/motion/split-heading";
import { SiteFooter } from "@/src/components/site-footer";
import { SiteHeader } from "@/src/components/site-header";
import type { ListingOption } from "@/src/features/listings/types";
import { Roll } from "@/src/components/motion/roll";
import {
  getPublicBusinessListing,
  getRelatedPublicBusinessListings,
} from "./data";

export const metadata: Metadata = {
  title: "Confidential Business Listing | Palmgate Business Advisors",
  description:
    "Review public information about this Southwest Florida business opportunity and request qualified access to confidential materials.",
};

const confidentialMaterials = [
  "Financial summaries and historical performance",
  "Business operations, assets, and equipment",
  "Lease, property, and transition information",
];

export default async function BusinessListingDetailPage(
  props: PageProps<"/businesses/[slug]">,
) {
  const { slug } = await props.params;
  const listing = await getPublicBusinessListing(slug);

  if (!listing) {
    notFound();
  }

  const [relatedListings] = await Promise.all([
    getRelatedPublicBusinessListings(listing.slug),
  ]);
  const target: ListingOption = {
    slug: listing.slug,
    title: listing.title,
  };

  return (
    <>
      <SiteHeader />
      <main className="bg-sand flex-1 pb-16">
        <div className="mx-auto max-w-[1440px] px-5 pt-6 sm:px-8 sm:pt-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="text-stone mb-6 text-sm">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  className="hover:text-ink focus-visible:outline-brass-deep rounded-sm focus-visible:outline-2"
                  href="/"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li>
                <Link
                  className="hover:text-ink focus-visible:outline-brass-deep rounded-sm focus-visible:outline-2"
                  href="/businesses-for-sale"
                >
                  Businesses for sale
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="text-ink font-semibold">
                Listing details
              </li>
            </ol>
          </nav>

          <div className="mb-5 flex flex-wrap items-center gap-2">
            <SampleBadge className="min-h-7" />
            <span className="eyebrow bg-ink text-primary-foreground inline-flex min-h-7 items-center gap-1.5 rounded-full border-l-2 border-brass px-2.5">
              <LockKeyhole aria-hidden="true" className="size-3.5" />
              Confidential opportunity
            </span>
            {listing.credentials ? (
              <span className="eyebrow border-border bg-card text-ink inline-flex min-h-7 items-center gap-1.5 rounded-full border px-2.5">
                <BadgeCheck
                  aria-hidden="true"
                  className="text-brass-deep size-3.5"
                />
                {listing.credentials}
              </span>
            ) : null}
          </div>

          <SplitHeading as="h1" play="load" className="type-display-sm font-heading text-ink">
            {listing.title}
          </SplitHeading>
          <Reveal after={0.45} as="p" className="text-stone mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm sm:text-base">
            <MapPin
              aria-hidden="true"
              className="text-brass-deep size-4 shrink-0"
            />
            <span>{listing.location}</span>
            <span aria-hidden="true">·</span>
            <span>{listing.category}</span>
          </Reveal>

          <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(19rem,0.8fr)]">
            <div className="min-w-0 space-y-6">
              <section
                aria-label="Confidential listing overview"
                className="grid gap-3 sm:grid-cols-[minmax(0,1.65fr)_minmax(10rem,0.55fr)]"
              >
                {/* 16:10 photo box from sm up; the clipped photo layer lets the
                    tile grow taller only if its text needs more room. */}
                <Reveal
                  className="bg-ink text-sand relative flex min-h-64 flex-col justify-between rounded-[14px] p-6 sm:aspect-[16/10] sm:p-8"
                  wipe
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 overflow-hidden rounded-[14px]"
                    data-wipe
                  >
                    <Image
                      alt=""
                      className="object-cover opacity-60"
                      fill
                      loading="eager"
                      sizes="(min-width: 1440px) 700px, (min-width: 1024px) 50vw, (min-width: 640px) 70vw, 100vw"
                      src={getSampleImage(listing.category, listing.slug)}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(14_42_35/0.55)_0%,rgb(14_42_35/0.92)_100%)]" />
                  </div>
                  <div className="relative flex items-center justify-between gap-4">
                    <span className="eyebrow text-brass">
                      {listing.category}
                    </span>
                    <span className="eyebrow border-primary-foreground/30 bg-ink/70 inline-flex items-center gap-1.5 rounded-full border px-2 py-1">
                      <LockKeyhole aria-hidden="true" className="size-3" />
                      NDA required
                    </span>
                  </div>
                  <div className="relative">
                    <Anchor
                      aria-hidden="true"
                      className="text-brass mb-5 size-14"
                      strokeWidth={1.3}
                    />
                    <h2 className="font-heading text-2xl sm:text-3xl leading-[1.1]">
                      A closer look, shared with discretion.
                    </h2>
                    <p className="text-primary-foreground/75 mt-3 max-w-xl text-sm leading-6">
                      Facility photographs and identifying business details
                      are withheld from this public overview.
                    </p>
                  </div>
                  <p className="text-primary-foreground/70 relative mt-8 border-t border-primary-foreground/20 pt-4 text-xs leading-5">
                    Location and opportunity information may be generalized to
                    protect confidentiality.
                  </p>
                </Reveal>
                <div className="grid gap-3 sm:grid-rows-2">
                  <div className="border-border bg-card flex min-h-28 flex-col justify-between rounded-lg border p-4 sm:min-h-0">
                    <ShieldCheck
                      aria-hidden="true"
                      className="text-brass-deep size-6"
                    />
                    <p className="font-heading text-ink mt-5 text-sm">
                      Buyer qualification
                    </p>
                    <p className="text-stone mt-1 text-xs leading-5">
                      Confidential materials require advisor review.
                    </p>
                  </div>
                  <div className="border-border bg-sand flex min-h-28 flex-col justify-between rounded-lg border p-4 sm:min-h-0">
                    <LockKeyhole
                      aria-hidden="true"
                      className="text-brass-deep size-6"
                    />
                    <p className="font-heading text-ink mt-5 text-sm">
                      NDA process
                    </p>
                    <p className="text-stone mt-1 text-xs leading-5">
                      A request is not an executed agreement or approval.
                    </p>
                  </div>
                </div>
              </section>

              <section className="border-line bg-paper rounded-[14px] border p-6 sm:p-8">
                <p className="eyebrow text-brass-deep">
                  Public opportunity profile
                </p>
                <div>
                  <h3 className="font-heading text-ink mt-3 text-[1.75rem] leading-tight">
                    Confidential materials available for review
                  </h3>
                  <p className="text-stone mt-2 text-sm leading-6">
                    Subject to buyer qualification, seller approval, and an
                    executed non-disclosure agreement, an advisor may provide
                    additional information about:
                  </p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {confidentialMaterials.map((material) => (
                      <li
                        className="text-ink flex items-start gap-2 text-sm leading-5"
                        key={material}
                      >
                        <Check
                          aria-hidden="true"
                          className="text-brass-deep mt-0.5 size-4 shrink-0"
                        />
                        {material}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="border-brass/30 bg-secondary rounded-lg border p-5 sm:p-7">
                <div className="flex items-start gap-3">
                  <LockKeyhole
                    aria-hidden="true"
                    className="text-brass-deep mt-0.5 size-5 shrink-0"
                  />
                  <div>
                    <h2 className="font-heading text-ink text-lg leading-[1.1]">
                      Financial and identifying details are withheld
                    </h2>
                    <p className="text-stone mt-2 text-sm leading-6">
                      This public page does not include asking price, revenue,
                      cash flow, exact facility address, or other confidential
                      operating information. Submitting a request does not
                      guarantee access or availability.
                    </p>
                    <Link
                      className="text-brass-deep focus-visible:outline-brass-deep mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
                      href="#buyer-criteria"
                    >
                      Request a confidential review
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </div>
              </section>
            </div>

            <aside
              aria-label="Opportunity figures"
              className="min-w-0 lg:sticky lg:top-24 lg:row-span-2 lg:self-start"
            >
              <div className="border-line bg-paper rounded-[14px] border p-6 sm:p-7">
                <p className="eyebrow text-brass-deep">At a glance</p>
                <dl className="divide-line mt-4 divide-y">
                  {[
                    { label: "Industry", value: listing.category },
                    { label: "Market", value: listing.location },
                    { label: "Access", value: "Qualification and NDA" },
                    { label: "Financials", value: "Shared after NDA" },
                  ].map((item) => (
                    <div
                      className="flex items-baseline justify-between gap-4 py-3.5"
                      key={item.label}
                    >
                      <dt className="eyebrow text-stone">
                        {item.label}
                      </dt>
                      <dd className="text-ink text-right text-[0.95rem] font-medium">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Link
                  data-magnetic
                  className="bg-brass text-ink focus-visible:outline-brass-deep mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 font-medium transition-colors hover:bg-[#c29b58] focus-visible:outline-2 focus-visible:outline-offset-2"
                  href="#buyer-criteria"
                >
                  <Roll>Request a confidential review</Roll>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
                <p className="text-stone mt-4 text-xs leading-5">
                  A request is not an executed agreement or approval.
                </p>
              </div>
            </aside>

            <div className="min-w-0 lg:col-start-1">
              <BuyerCriteriaForm compact listings={[target]} target={target} />
            </div>
          </div>

          <section aria-labelledby="related-listings-title" className="mt-14">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-brass-deep">
                  Listing intermediary
                </p>
                <h2
                  className="font-heading text-ink mt-2 text-2xl sm:text-3xl leading-[1.1]"
                  id="related-listings-title"
                >
                  Similar businesses for sale
                </h2>
                <p className="text-stone mt-2 max-w-2xl text-sm leading-6">
                  Explore other active opportunities. Their confidential
                  information is also withheld pending qualification and NDA.
                </p>
              </div>
              <Link
                className="text-brass-deep focus-visible:outline-brass-deep inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
                href="/businesses-for-sale"
              >
                View all listings
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            {relatedListings.length > 0 ? (
              <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {relatedListings.map((relatedListing, index) => (
                  <Reveal as="li" d={index} key={relatedListing.id} wipe>
                    <ListingCard listing={relatedListing} />
                  </Reveal>
                ))}
              </ul>
            ) : (
              <div className="border-border bg-card rounded-lg border p-6">
                <p className="text-stone text-sm leading-6">
                  No other active opportunities are available to show right
                  now.
                </p>
              </div>
            )}
          </section>

          <p className="text-stone mt-10 border-t border-border pt-5 text-xs leading-5">
            Opportunity information is subject to seller verification and
            independent buyer due diligence. Nothing on this page is an offer
            to sell or a guarantee of transaction terms.
          </p>
          <Link
            className="text-stone hover:text-ink focus-visible:outline-brass-deep mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
            href="/businesses-for-sale"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to all businesses
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
