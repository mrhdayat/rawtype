"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!barRef.current) return;

    const ctx = gsap.context(() => {
      // Progress bar memanjang dan berubah ketebalannya
      gsap.to(barRef.current, {
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
        height: "100%",
        borderLeftWidth: "6px", // Thickness change
        ease: "none",
      });
    }, barRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed right-0 top-0 w-2 h-full z-50 pointer-events-none border-l-[1px] border-[var(--ink)]">
      <div
        ref={barRef}
        className="absolute top-0 right-0 bg-[var(--cyan)] border-l-[1px] border-[var(--ink)] origin-top"
        style={{ width: '100%', height: '0%' }}
      />
    </div>
  );
}
