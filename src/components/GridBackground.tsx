"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function GridBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current) return;

    // The Grid Line GSAP Scroll Scrub
    // We animate the pseudo-elements or background size to create the effect of lines changing thickness
    // Another approach is just scaling a grid container or adjusting opacity
    const ctx = gsap.context(() => {
      gsap.to(containerRef.current, {
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
        // For brutalist visible structure, we increase opacity and scale slightly
        opacity: 0.8,
        scale: 1.05,
        ease: "none",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[-1] opacity-20"
      style={{
        backgroundImage: `
          linear-gradient(to right, var(--ink) 1px, transparent 1px),
          linear-gradient(to bottom, var(--ink) 1px, transparent 1px)
        `,
        backgroundSize: "50px 50px",
        backgroundPosition: "center top",
      }}
    />
  );
}
