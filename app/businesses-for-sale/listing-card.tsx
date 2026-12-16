import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, LockKeyhole, MapPin } from "lucide-react";

import { SampleBadge } from "@/src/components/sample-badge";
import type { PublicListingSummary } from "@/src/features/listings/types";
import { getSampleImage } from "@/src/lib/sample-images";
import { Roll } from "@/src/components/motion/roll";

export function ListingCard({
  listing,
  eager = false,
}: {
  listing: PublicListingSummary;
  /** Load eagerly: only for the first card above the fold (LCP). */
  eager?: boolean;
}) {
  return (
    <article data-cursor="view" className="group border-line bg-paper flex h-full flex-col overflow-hidden rounded-[14px] border transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgb(14_42_35/0.35)]">
      <div data-wipe className="img-zoom bg-ink relative aspect-[16/10] overflow-hidden">
        <Image
          alt=""
          className="object-cover"
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1440px) 360px, (min-width: 1280px) 26vw, (min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
          src={getSampleImage(listing.category, listing.slug)}
        />
        <span className="label-mono bg-ink/75 text-sand absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 backdrop-blur">
          <LockKeyhole aria-hidden="true" className="size-3" />
          NDA required
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="label-mono text-stone truncate">{listing.category}</p>
          <SampleBadge />
        </div>
        <h2 className="font-heading text-ink mt-4 line-clamp-2 text-[1.6rem] leading-[1.12]">
          {listing.title}
        </h2>
        <p className="text-stone mt-3 text-sm leading-6">
          {listing.credentials ?? "Confidential business opportunity"}
        </p>
        <p className="text-stone mt-4 flex items-center gap-1.5 text-sm">
          <MapPin aria-hidden="true" className="text-brass-deep size-4 shrink-0" />
          {listing.location}
        </p>
        <p className="border-line text-stone mt-5 border-t pt-4 text-xs leading-5">
          Financial and identifying details are shared after qualification and
          an executed NDA.
        </p>
        <div className="mt-auto pt-5">
          <Link
            data-magnetic
            className="border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-sand focus-visible:outline-brass-deep inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            href={`/businesses/${encodeURIComponent(listing.slug)}`}
            prefetch={false}
          >
            <Roll>Request NDA / CIM</Roll>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
