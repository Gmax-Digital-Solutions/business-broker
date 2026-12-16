import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/src/components/motion/reveal";
import type { PersonaItem } from "@/src/features/home/types";

type PersonaCardsProps = {
  items: PersonaItem[];
};

export function PersonaCards({ items }: PersonaCardsProps) {
  return (
    <section aria-label="Business owner and buyer advisory">
      <ul className="dim-siblings grid gap-6 md:grid-cols-2">
        {items.map((item, index) => (
          <Reveal
            as="li"
            className="rule-grow border-line bg-paper relative flex flex-col overflow-hidden rounded-[14px] border p-8 sm:p-10"
            key={item.title}
            x={index % 2 === 0 ? -80 : 80}
          >
            <p className="label-mono text-brass-deep">{item.eyebrow}</p>
            <h2 className="type-h2 text-ink mt-5 text-[clamp(32px,3.4vw,48px)]">
              {item.title}
            </h2>
            <p className="text-stone mt-4">{item.description}</p>
            <Link
              className="arrow-slide text-ink hover:text-brass-deep focus-visible:outline-brass-deep mt-8 inline-flex min-h-11 items-center gap-2 self-start font-medium underline decoration-1 underline-offset-[6px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
              href={item.href}
              prefetch={false}
            >
              {item.linkLabel}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
