import type { ReactNode } from "react";

/**
 * Inline SVG icons keyed by complication id (see src/data/complications.ts).
 * Inline SVG keeps the site light — no icon library needed.
 */
const paths: Record<string, ReactNode> = {
  // Light source with a halo ring and rays
  halos: (
    <>
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="12" cy="12" r="6" strokeDasharray="2 2.2" />
      <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2 2M17.4 17.4l2 2M4.6 19.4l2-2M17.4 6.6l2-2" />
    </>
  ),
  // Drop with a crack
  "dry-eye": (
    <>
      <path d="M12 2.5S5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z" />
      <path d="M12 9l-1.5 3 2.5 1.5-1.5 3" />
    </>
  ),
  // Line trending back down
  regression: (
    <>
      <path d="M3 17l5-6 4 3 4-6" />
      <path d="M16 8l5 8" />
      <path d="M21 11.5V16h-4.5" />
    </>
  ),
  // Wavy, distorted lines
  hoa: (
    <>
      <path d="M2 7c2.5-2 4.5 2 7 0s4.5-2 7 0 4.5 2 6 0" />
      <path d="M2 12c2.5-2 4.5 2 7 0s4.5-2 7 0 4.5 2 6 0" />
      <path d="M2 17c2.5-2 4.5 2 7 0s4.5-2 7 0 4.5 2 6 0" />
    </>
  ),
  // Cornea profile bulging forward
  ectasia: (
    <>
      <path d="M8 3c-3 3-3 15 0 18" />
      <path d="M8 3c5 2 10 6 10 10 0 3-5 6-10 8" />
      <path d="M21 9v2M21 14v.5" />
    </>
  ),
  // Lightning bolt
  pain: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
};

export function ComplicationIcon({ id, className = "w-6 h-6" }: { id: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[id]}
    </svg>
  );
}
