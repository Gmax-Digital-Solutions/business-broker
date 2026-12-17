import type { ReactNode } from "react";

/**
 * Rolling label for buttons and links: on hover the text rolls up and a copy
 * (drawn with text-shadow, so screen readers hear the label once) rolls in.
 * Pure CSS (.roll in app/globals.css); safe in server components.
 */
export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
    </span>
  );
}
