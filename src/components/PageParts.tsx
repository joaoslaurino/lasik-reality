import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Top banner used by every inner page. */
export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="bg-brand dark:bg-[#12233a] text-white dark:text-ink">
      <div className="max-w-3xl mx-auto px-6 py-14">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">{title}</h1>
        {intro && <p className="text-lg text-blue-100 leading-relaxed">{intro}</p>}
      </div>
    </section>
  );
}

/** Content section with optional alternating background. */
export function Section({
  id,
  heading,
  icon,
  alt = false,
  children,
}: {
  id?: string;
  heading?: string;
  icon?: ReactNode;
  alt?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`py-14 scroll-mt-20 ${alt ? "bg-surface/60" : ""}`}>
      <Reveal className="max-w-3xl mx-auto px-6">
        {heading && (
          <h2 className="text-3xl font-bold text-ink mb-6 flex items-center gap-3">
            {icon && (
              <span className="shrink-0 w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center">
                {icon}
              </span>
            )}
            {heading}
          </h2>
        )}
        {children}
      </Reveal>
    </section>
  );
}

/**
 * Marks content that still has to be written or verified.
 * Search the codebase for <Placeholder to find everything pending before launch.
 */
export function Placeholder({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`border-2 border-dashed border-line rounded-xl p-5 text-sm text-subtle bg-surface/40 ${className}`}
    >
      {children}
    </div>
  );
}

/** Image slot shown until real images are added. */
export function ImageSlot({ label, className = "aspect-square" }: { label: string; className?: string }) {
  return (
    <div
      className={`${className} bg-slot rounded-xl flex items-center justify-center text-center text-subtle text-sm p-3`}
    >
      {label}
    </div>
  );
}

/** "Not medical advice" notice. */
export function Disclaimer({ children }: { children: ReactNode }) {
  return (
    <div className="border-l-4 border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200 text-sm rounded-r-lg p-4">
      {children}
    </div>
  );
}
