import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";

import { SampleBadge } from "@/src/components/sample-badge";
import type { FeaturedListing } from "@/src/features/home/types";
import { getSampleImage } from "@/src/lib/sample-images";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 2,
});

type ListingCardProps = {
  listing: FeaturedListing;
  /** Load the photo eagerly; use only for the first card above the fold. */
  eager?: boolean;
};

export function ListingCard({ listing, eager = false }: ListingCardProps) {
  const figures = [
    { label: "Asking", value: listing.askingPrice },
    { label: "Revenue", value: listing.revenue },
    { label: "Cash flow", value: listing.cashFlow },
  ];

  return (
    <article data-cursor="view" className="group border-line bg-paper relative flex h-full flex-col overflow-hidden rounded-[14px] border transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgb(14_42_35/0.35)]">
      <div data-wipe className="img-zoom bg-ink relative aspect-[16/10] overflow-hidden">
        <Image
          alt=""
          className="object-cover"
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1440px) 440px, (min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          src={getSampleImage(listing.category, listing.slug)}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="label-mono text-stone truncate">{listing.category}</p>
          <SampleBadge />
        </div>
        <h3 className="font-heading text-ink mt-4 text-[1.75rem] leading-[1.1]">
          <Link
            className="focus-visible:outline-brass-deep rounded-sm after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4"
            href={`/contact?listing=${encodeURIComponent(listing.slug)}`}
            prefetch={false}
          >
            {listing.title}
          </Link>
        </h3>
        <dl className="border-line mt-6 grid grid-cols-3 gap-3 border-t pt-5">
          {figures.map((figure) => (
            <div key={figure.label}>
              <dt className="label-mono text-stone">
                {figure.label}
              </dt>
              <dd className="text-ink mt-1.5 text-lg font-medium tabular-nums">
                {currency.format(figure.value)}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-stone mt-auto flex items-center gap-1.5 pt-6 text-sm">
          <MapPin aria-hidden="true" className="text-brass-deep size-4 shrink-0" />
          {listing.location}
        </p>
      </div>
    </article>
  );
}
