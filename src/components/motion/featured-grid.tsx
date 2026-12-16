"use client";

import { useMemo, useState } from "react";

import { ListingCard } from "@/src/components/listing-card";
import { Reveal } from "@/src/components/motion/reveal";
import type { FeaturedListing } from "@/src/features/home/types";

const ALL = "All";

/**
 * Featured listings with filter chips (built from the listings' own
 * categories). Cards re-enter on filter change; a live region announces the
 * count. Chips only appear when there are at least two categories.
 */
export function FeaturedGrid({ listings }: { listings: FeaturedListing[] }) {
  const categories = useMemo(
    () => [...new Set(listings.map((listing) => listing.category))],
    [listings],
  );
  const [filter, setFilter] = useState(ALL);
  const visible =
    filter === ALL
      ? listings
      : listings.filter((listing) => listing.category === filter);

  return (
    <div>
      {categories.length > 1 ? (
        <div
          aria-label="Filter featured businesses"
          className="mb-8 flex flex-wrap gap-2"
          role="group"
        >
          {[ALL, ...categories].map((category) => {
            const active = category === filter;
            return (
              <button
                aria-pressed={active}
                className={`focus-visible:outline-brass-deep inline-flex min-h-11 items-center rounded-full border px-5 text-[0.95rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  active
                    ? "border-ink bg-ink text-sand"
                    : "border-ink/20 text-ink hover:border-ink/50"
                }`}
                key={category}
                onClick={() => setFilter(category)}
                type="button"
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? "business" : "businesses"}
      </p>

      {/* Keyed by filter so the cards remount and re-enter. */}
      <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" key={filter}>
        {visible.map((listing, index) => (
          <Reveal as="li" d={index} key={listing.slug} wipe>
            <ListingCard eager={filter === ALL && index === 0} listing={listing} />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
