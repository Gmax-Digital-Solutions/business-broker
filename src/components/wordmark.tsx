import { FIRM_NAME_SUFFIX, FIRM_SHORT_NAME } from "@/src/config/site";

type WordmarkProps = {
  /** "dark" text for light backgrounds, "light" text for ink surfaces. */
  tone?: "dark" | "light";
  /** Hide the "Business Advisors" line on small screens (quick-nav pill). */
  compact?: boolean;
  className?: string;
};

export function Wordmark({
  tone = "dark",
  compact = false,
  className = "",
}: WordmarkProps) {
  const nameColor = tone === "dark" ? "text-ink" : "text-sand";
  const suffixColor = tone === "dark" ? "text-stone" : "text-mist";

  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span
        className={`font-heading text-[1.5rem] sm:text-[1.7rem] leading-none font-bold tracking-tight transition-colors ${nameColor}`}
      >
        {FIRM_SHORT_NAME}
      </span>{" "}
      <span
        className={`eyebrow mt-1 transition-colors ${suffixColor} ${compact ? "hidden sm:block" : ""}`}
      >
        {FIRM_NAME_SUFFIX}
      </span>
    </span>
  );
}
