import { cn } from "@/lib/utils";
import { withEmphasis } from "@/src/components/emphasis";
import { Reveal } from "@/src/components/motion/reveal";
import { SplitHeading } from "@/src/components/motion/split-heading";

export { withEmphasis };

type SectionHeadingProps = {
  eyebrow?: string;
  /** Wrap one word in *asterisks* to set it in italic serif. */
  title: string;
  description?: string;
  align?: "left" | "center";
  headingLevel?: "h1" | "h2";
  inverse?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  headingLevel = "h2",
  inverse = false,
  className,
}: SectionHeadingProps) {
  const isPageTitle = headingLevel === "h1";

  // Headline words rise first; eyebrow and intro fade up after.
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal
          after={0.3}
          as="p"
          className={cn(
            "label-mono mb-5",
            align === "center" && "mx-auto",
            inverse ? "text-brass" : "text-brass-deep",
          )}
        >
          {eyebrow}
        </Reveal>
      ) : null}
      <SplitHeading
        as={headingLevel}
        className={cn(
          isPageTitle ? "type-display-sm" : "type-h2",
          inverse ? "text-sand" : "text-ink",
        )}
        play={isPageTitle ? "load" : "scroll"}
      >
        {withEmphasis(title)}
      </SplitHeading>
      {description ? (
        <Reveal
          after={0.45}
          as="p"
          className={cn(
            "mt-6",
            align === "center" && "mx-auto",
            inverse ? "text-mist" : "text-stone",
          )}
        >
          {description}
        </Reveal>
      ) : null}
    </div>
  );
}
