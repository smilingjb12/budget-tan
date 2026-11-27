import type { ReactNode } from "react";
import { InkIcon } from "~/components/ink/ink-icon";

/*
 * Category icons for the ink theme: the familiar pictogram for each Lucide
 * category, so it reads at a glance, redrawn as brush strokes with one
 * vermilion accent (`ink-accent`).
 */
const ACCENT = "ink-accent";

const ICONS: Record<string, ReactNode> = {
  // Food: rice bowl with chopsticks.
  utensils: (
    <>
      <path d="M3.5 11.5h17c0 4.7-3.8 8-8.5 8s-8.5-3.3-8.5-8z" />
      <path d="M9.5 19.4 9 21h6l-.5-1.6" />
      <path className={ACCENT} d="M12.5 9.5 19.5 3M15 10.2 21 4.8" />
    </>
  ),
  // Transportation: car from the front with a taxi roof sign.
  "car-taxi-front": (
    <>
      <path d="M5.4 11.5 7 7.4c.3-.7.9-1.1 1.6-1.1h6.8c.7 0 1.3.4 1.6 1.1l1.6 4.1" />
      <path d="M3.5 17.2v-3.7c0-1.1.9-2 2-2h13c1.1 0 2 .9 2 2v3.7z" />
      <path d="M5.8 17.2v2.3M18.2 17.2v2.3M7 14.4h1.2M15.8 14.4H17" />
      <path className={ACCENT} d="M10 6.3V4.3h4v2" />
    </>
  ),
  // Rent & Bills: house with a door.
  house: (
    <>
      <path d="M2.8 11.2 12 3.6l9.2 7.6" />
      <path d="M5.3 9.4V20h13.4V9.4" />
      <path className={ACCENT} d="M10 20v-5.2h4V20" />
    </>
  ),
  // Shopping: shopping bag.
  "shopping-cart": (
    <>
      <path d="M5 8.2h14l-1 12.3H6z" />
      <path className={ACCENT} d="M9 11V7a3 3 0 0 1 6 0v4" />
    </>
  ),
  // Travel: airplane with speed lines.
  plane: (
    <>
      <path
        transform="rotate(45 12 12)"
        d="M12 2.5c.8 0 1.4.9 1.4 2v5l7.1 4.3v1.8l-7.1-2.1v4.6l2.4 1.8v1.4l-3.8-1-3.8 1v-1.4l2.4-1.8v-4.6l-7.1 2.1v-1.8l7.1-4.3v-5c0-1.1.6-2 1.4-2z"
      />
      <path className={ACCENT} d="M3 17.5 5.5 15M6.5 21 9 18.5" />
    </>
  ),
  // Leisure: comedy and tragedy masks.
  drama: (
    <>
      <path d="M14 8.6V3.2c-3.3-1.2-6.7-1.2-10 0V8c0 3.3 2.2 5.6 5 6.3.35-.09.68-.2 1-.33" />
      <path d="M6.2 6.6 7.8 7.2M10.2 7.2l1.6-.6M6.8 11.3c.8-.8 1.8-.8 2.6 0" />
      <path d="M10 10.2c3.3-1.2 6.7-1.2 10 0V15c0 3.3-2.2 5.6-5 6.3-2.8-.7-5-3-5-6.3z" />
      <path d="M12.4 13.3c.5-.6 1.2-.6 1.7 0M15.9 13.3c.5-.6 1.2-.6 1.7 0" />
      <path className={ACCENT} d="M12.6 16.6c1.4 1.4 3.4 1.4 4.8 0" />
    </>
  ),
  // Education: graduation cap with a tassel.
  "graduation-cap": (
    <>
      <path d="M2.5 9.2 12 4.6l9.5 4.6-9.5 4.6z" />
      <path d="M6.3 11.2v4.4c0 1.5 2.6 2.8 5.7 2.8s5.7-1.3 5.7-2.8v-4.4" />
      <path className={ACCENT} d="M21.5 9.2v5.6" />
    </>
  ),
  // Wellness and Beauty: heart with a pulse line.
  "heart-pulse": (
    <>
      <path d="M12 20.2s-8-4.7-8-10.6C4 6.9 6 5 8.5 5c1.5 0 2.7.7 3.5 1.9C12.8 5.7 14 5 15.5 5 18 5 20 6.9 20 9.6c0 5.9-8 10.6-8 10.6z" />
      <path className={ACCENT} d="M6.4 12.3h2.4l1.5-2.5 2.4 4.8 1.6-2.3h3.3" />
    </>
  ),
  // Other: receipt with a torn edge.
  "receipt-text": (
    <>
      <path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" />
      <path d="M9 7.5h6M9 11h6" />
      <path className={ACCENT} d="M9 14.5h3.5" />
    </>
  ),
  // Gifts: wrapped box with a bow.
  gift: (
    <>
      <path d="M3.5 8.2h17v3.4h-17z" />
      <path d="M5 11.6h14V20H5z" />
      <path d="M12 8.2V20" />
      <path
        className={ACCENT}
        d="M12 8.2C10.4 5.2 7.4 4.4 7.4 6.3c0 1.5 2.8 1.9 4.6 1.9s4.6-.4 4.6-1.9c0-1.9-3-1.1-4.6 1.9"
      />
    </>
  ),
  // Paycheck: banknote.
  "hand-coins": (
    <>
      <path d="M2.5 6.5h19v11h-19z" />
      <circle cx="12" cy="12" r="2.6" />
      <path className={ACCENT} d="M5.5 9.5v5M18.5 9.5v5" />
    </>
  ),
};

export function InkCategoryIcon({
  icon,
  className,
  onFill = false,
}: {
  icon: string;
  className?: string;
  /** The icon sits on a filled seal-red tile: draw accents in the icon colour. */
  onFill?: boolean;
}) {
  return (
    <InkIcon className={className} onFill={onFill}>
      {ICONS[icon] ?? ICONS["receipt-text"]}
    </InkIcon>
  );
}

/*
 * Interface icons for the ink theme (bottom nav, add button). No accent: the
 * active tab is already marked in red, so red details on idle tabs would
 * compete with it.
 */
const UI_ICONS = {
  // Clock turning back.
  history: (
    <>
      <path d="M3.5 12a8.5 8.5 0 1 0 2.5-6" />
      <path d="M3.4 3.6v4h4" />
      <path d="M12 7.5V12l3.2 2" />
    </>
  ),
  // Line chart on axes.
  charts: (
    <>
      <path d="M3.5 3.5v17h17" />
      <path d="M7.5 15.5 11 11.3l3 2.6 5.5-6.4" />
    </>
  ),
  // Two sliders.
  settings: (
    <>
      <path d="M4 7h8.5M17.5 7H20M4 17h2.5M11.5 17H20" />
      <circle cx="15" cy="7" r="2.4" />
      <circle cx="9" cy="17" r="2.4" />
    </>
  ),
  // Plus, for adding a record.
  add: <path d="M12 4.5v15M4.5 12h15" />,
} satisfies Record<string, ReactNode>;

export function InkUiIcon({
  icon,
  className,
}: {
  icon: keyof typeof UI_ICONS;
  className?: string;
}) {
  return <InkIcon className={className}>{UI_ICONS[icon]}</InkIcon>;
}
