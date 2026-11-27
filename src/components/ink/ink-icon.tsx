import type { ReactNode } from "react";
import { cn } from "~/lib/utils";

/**
 * The 24×24 frame every ink-theme icon is drawn in: strokes of currentColor,
 * roughened by the `#ink-brush` filter from <InkFilters />. Paths marked
 * `ink-accent` / `ink-accent-fill` take the vermilion accent.
 */
export function InkIcon({
  children,
  className,
  onFill = false,
}: {
  children: ReactNode;
  className?: string;
  /** The icon sits on a filled seal-red tile: draw accents in the icon colour. */
  onFill?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("ink-icon", onFill && "ink-icon-on-fill", className)}
    >
      {children}
    </svg>
  );
}
