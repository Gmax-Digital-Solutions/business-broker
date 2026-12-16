import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { withEmphasis } from "@/src/components/emphasis";
import { Reveal } from "@/src/components/motion/reveal";
import { Roll } from "@/src/components/motion/roll";
import { ScrubWords } from "@/src/components/motion/scrub-words";

type CtaBandProps = {
  eyebrow?: string;
  /** Wrap one word in *asterisks* for italic serif emphasis. */
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** "navy" = ink band, "bronze" = light centred band (names kept for callers). */
  tone?: "navy" | "bronze";
};

export function CtaBand({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  tone = "navy",
}: CtaBandProps) {
  const dark = tone === "navy";

  return (
    <section
      className={cn(
        "relative overflow-hidden",
        dark
          ? "bg-ink"
          : "from-sand to-paper border-line border-t bg-gradient-to-b",
      )}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-8 px-5 py-24 text-center sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        <div className="max-w-4xl">
          {eyebrow ? (
            <Reveal
              as="p"
              className={cn(
                "label-mono mx-auto mb-5",
                dark ? "text-brass" : "text-brass-deep",
              )}
            >
              {eyebrow}
            </Reveal>
          ) : null}
          {/* Words light up from 25% to 100% opacity with scroll. */}
          <ScrubWords
            className={cn("type-h2", dark ? "text-sand" : "text-ink")}
          >
            {withEmphasis(title)}
          </ScrubWords>
          <Reveal
            as="p"
            className={cn(
              "mx-auto mt-6",
              dark ? "text-mist" : "text-stone",
            )}
          >
            {description}
          </Reveal>
        </div>
        <Reveal
          after={0.15}
          className="flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link
            className={cn(
              "bg-brass text-ink inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-medium transition-colors hover:bg-[#c29b58] focus-visible:outline-2 focus-visible:outline-offset-4",
              dark
                ? "focus-visible:outline-brass"
                : "focus-visible:outline-brass-deep",
            )}
            data-magnetic
            href={primaryHref}
            prefetch={false}
          >
            <Roll>{primaryLabel}</Roll>
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          {secondaryLabel && secondaryHref ? (
            <Link
              className={cn(
                "inline-flex min-h-12 items-center justify-center rounded-full border px-6 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4",
                dark
                  ? "border-sand/30 text-sand hover:bg-sand/10 focus-visible:outline-brass"
                  : "border-ink/20 text-ink hover:bg-ink/5 focus-visible:outline-brass-deep",
              )}
              data-magnetic
              href={secondaryHref}
              prefetch={false}
            >
              <Roll>{secondaryLabel}</Roll>
            </Link>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
