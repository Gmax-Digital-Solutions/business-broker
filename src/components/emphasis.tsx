import { Fragment, type ReactNode } from "react";

/** Renders "*word*" segments of a heading as brass accent words. */
export function withEmphasis(text: string): ReactNode {
  const parts = text.split(/\*([^*]+)\*/);
  if (parts.length === 1) return text;

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <em className="accent-word" key={index}>
        {part}
      </em>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
