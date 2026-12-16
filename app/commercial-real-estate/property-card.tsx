import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  LockKeyhole,
  MapPin,
} from "lucide-react";

import { SampleBadge } from "@/src/components/sample-badge";
import { getSampleImage } from "@/src/lib/sample-images";
import type { PublicCommercialProperty } from "@/src/features/commercial/types";
import { Roll } from "@/src/components/motion/roll";
import {
  commercialPropertyTypes,
  commercialTransactions,
} from "@/src/features/commercial/types";

export function CommercialPropertyCard({
  featured = false,
  property,
}: {
  featured?: boolean;
  property: PublicCommercialProperty;
}) {
  const propertyType = commercialPropertyTypes.find(
    (option) => option.value === property.propertyType,
  );
  const transaction = commercialTransactions.find(
    (option) => option.value === property.transactionType,
  );

  return (
    <article data-cursor="view" className="group border-line bg-paper flex h-full flex-col overflow-hidden rounded-[14px] border transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgb(14_42_35/0.35)]">
      <div data-wipe className="img-zoom bg-ink relative aspect-[16/10] overflow-hidden">
        <Image
          alt=""
          className="object-cover"
          fill
          sizes="(min-width: 1280px) 440px, (min-width: 768px) 50vw, 100vw"
          src={getSampleImage("commercial", property.id)}
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {featured ? (
            <span className="label-mono bg-ink/75 text-sand rounded-full px-2.5 py-1 backdrop-blur">
              Featured
            </span>
          ) : null}
          {property.illustrative ? (
            <span className="label-mono bg-paper/90 text-brass-deep rounded-full px-2.5 py-1">
              Illustrative preview
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="label-mono text-stone inline-flex items-center gap-1.5 truncate">
            <Building2 aria-hidden="true" className="size-3.5" />
            {propertyType?.label ?? "Commercial property"}
          </p>
          <SampleBadge />
        </div>
        <p className="text-stone flex items-center gap-1.5 text-sm">
          <MapPin
            aria-hidden="true"
            className="text-brass-deep size-4 shrink-0"
          />
          {property.county} County, Florida
        </p>
        <h3 className="font-heading text-ink text-[1.6rem] leading-[1.12]">
          {property.title}
        </h3>
        <p className="text-stone mt-2 text-sm leading-6">
          {property.summary}
        </p>
        <dl className="border-border text-stone mt-4 grid grid-cols-2 gap-3 border-y py-3 text-xs">
          <div>
            <dt className="font-semibold">Transaction</dt>
            <dd className="text-ink mt-1">
              {transaction?.label ?? "Commercial"}
            </dd>
          </div>
          {property.buildingAreaSqFt ? (
            <div>
              <dt className="font-semibold">Building area</dt>
              <dd className="text-ink mt-1">
                {new Intl.NumberFormat("en-US").format(
                  property.buildingAreaSqFt,
                )}{" "}
                sq ft
              </dd>
            </div>
          ) : null}
        </dl>
        <p className="text-stone mt-3 mb-5 flex items-start gap-2 text-xs leading-5">
          <LockKeyhole
            aria-hidden="true"
            className="text-brass-deep mt-0.5 size-3.5 shrink-0"
          />
          Property addresses and financial details are not shown. Requests do
          not guarantee access or availability.
        </p>
        <Link
          data-magnetic
          className="border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-sand focus-visible:outline-brass-deep mt-auto inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border px-5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          href="#commercial-inquiry"
        >
          <Roll>Request details</Roll>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
