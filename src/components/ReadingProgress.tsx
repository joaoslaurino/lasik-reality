"use client";

import { useEffect, useRef } from "react";

/**
 * Thin bar at the very top showing how much of the page has been read.
 * Updates the bar's width directly (no React re-render per scroll event).
 */
export default function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed top-0 inset-x-0 h-1 z-[60] pointer-events-none">
      <div ref={barRef} className="h-full bg-amber-400 origin-left" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
