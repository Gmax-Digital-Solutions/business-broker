import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, LockKeyhole, MapPin, Store } from "lucide-react";

import { SampleBadge } from "@/src/components/sample-badge";
import { getSampleImage } from "@/src/lib/sample-images";
import type { PublicFranchiseOpportunity } from "@/src/features/franchise/types";
import { Roll } from "@/src/components/motion/roll";
import {
  franchiseMarkets,
  franchisePathways,
  franchiseSectors,
} from "@/src/features/franchise/types";

export function FranchiseOpportunityCard({
  opportunity,
}: {
  opportunity: PublicFranchiseOpportunity;
}) {
  const pathway = franchisePathways.find(
    (option) => option.value === opportunity.pathway,
  );
  const sector = franchiseSectors.find(
    (option) => option.value === opportunity.sector,
  );
  const market = franchiseMarkets.find(
    (option) => option.value === opportunity.market,
  );

  return (
    <article data-cursor="view" className="group border-line bg-paper flex h-full flex-col overflow-hidden rounded-[14px] border transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgb(14_42_35/0.35)]">
      <div data-wipe className="img-zoom bg-ink relative aspect-[16/10] overflow-hidden">
        <Image
          alt=""
          className="object-cover"
          fill
          sizes="(min-width: 1280px) 440px, (min-width: 768px) 50vw, 100vw"
          src={getSampleImage("franchise", opportunity.slug)}
        />
        {opportunity.illustrative ? (
          <span className="label-mono bg-paper/90 text-brass-deep absolute top-3 left-3 rounded-full px-2.5 py-1">
            Illustrative preview
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="label-mono text-stone inline-flex items-center gap-1.5 truncate">
            <Store aria-hidden="true" className="size-3.5" />
            {sector?.label ?? "Franchise opportunity"}
          </p>
          <SampleBadge />
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="border-line text-ink rounded-full border px-3 py-1 text-xs font-medium">
            {pathway?.label ?? "Franchise"}
          </span>
          <span className="text-stone inline-flex items-center gap-1 text-xs">
            <MapPin aria-hidden="true" className="size-3.5" />
            {market?.label ?? "Southwest Florida"}
          </span>
        </div>
        <h3 className="font-heading text-ink mt-4 text-[1.6rem] leading-[1.12]">
          {opportunity.title}
        </h3>
        <p className="text-stone mt-2 text-sm leading-6">
          {opportunity.summary}
        </p>
        <p className="text-stone mt-4 mb-5 flex items-start gap-2 text-xs leading-5">
          <LockKeyhole
            aria-hidden="true"
            className="text-brass-deep mt-0.5 size-3.5 shrink-0"
          />
          Brand identity and financial details are not shown. Requests do not
          guarantee access or availability.
        </p>
        <Link
          data-magnetic
          className="border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-sand focus-visible:outline-brass-deep mt-auto inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border px-5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          href="#franchise-strategy"
        >
          <Roll>Discuss this pathway</Roll>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
