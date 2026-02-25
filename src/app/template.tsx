"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!overlayRef.current) return;

    // On mount (navigation entry), we want the cyan overlay to shrink away to the left.
    // Meaning it starts full width (right to left wipe exit).
    gsap.fromTo(overlayRef.current,
      { scaleX: 1, transformOrigin: "left center" },
      { scaleX: 0, duration: 0.6, ease: "power4.inOut" }
    );
  }, [pathname]);

  return (
    <>
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[90] bg-[var(--cyan)] pointer-events-none"
        style={{ transformOrigin: "left center" }}
      />
      {children}
    </>
  );
}
