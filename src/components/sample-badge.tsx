type SampleBadgeProps = {
  label?: string;
  /** "light" for paper/sand surfaces, "dark" for ink surfaces. */
  tone?: "light" | "dark";
  className?: string;
};

/** Marks demo content so it can't be mistaken for a real listing. */
export function SampleBadge({
  label = "Sample listing",
  tone = "light",
  className = "",
}: SampleBadgeProps) {
  const toneClass =
    tone === "light"
      ? "border-brass-deep/40 bg-paper text-brass-deep"
      : "border-brass/60 bg-ink/70 text-brass";

  return (
    <span
      className={`label-mono inline-flex items-center rounded-full border px-2.5 py-1 ${toneClass} ${className}`}
    >
      {label}
    </span>
  );
}
