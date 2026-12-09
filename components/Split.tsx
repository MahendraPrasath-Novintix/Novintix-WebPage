import type { ReactNode } from "react";

/** Heading whose lines slide up out of a mask when scrolled into view. */
export default function Split({ lines, as: Tag = "h2", className = "" }: { lines: ReactNode[]; as?: "h2" | "h3"; className?: string }) {
  return (
    <Tag data-split className={className}>
      {lines.map((l, i) => (
        <span key={i} className="mask">
          <span data-split-line className="block">{l}</span>
        </span>
      ))}
    </Tag>
  );
}
