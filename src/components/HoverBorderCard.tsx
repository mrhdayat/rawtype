"use client";

import { useRef } from "react";
import gsap from "gsap";

export default function HoverBorderCard({
  children,
  className = ""
}: {
  children: React.ReactNode,
  className?: string
}) {
  const topRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const handleMouseEnter = () => {
    if (tlRef.current) tlRef.current.kill();
    tlRef.current = gsap.timeline();

    // Top: left to right
    // Right: top to bottom
    // Bottom: right to left
    // Left: bottom to top
    // Total duration per side: 0.3s as specified
    tlRef.current
      .to(topRef.current, { scaleX: 1, duration: 0.15, transformOrigin: "left" })
      .to(rightRef.current, { scaleY: 1, duration: 0.15, transformOrigin: "top" })
      .to(bottomRef.current, { scaleX: 1, duration: 0.15, transformOrigin: "right" })
      .to(leftRef.current, { scaleY: 1, duration: 0.15, transformOrigin: "bottom" });

    gsap.to(overlayRef.current, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
  };

  const handleMouseLeave = () => {
    if (tlRef.current) tlRef.current.kill();
    // Fast reset
    tlRef.current = gsap.timeline();
    tlRef.current.to([topRef.current, rightRef.current, bottomRef.current, leftRef.current], {
      scaleX: 0,
      scaleY: 0,
      duration: 0.2,
      ease: "power1.in"
    });

    gsap.to(overlayRef.current, { y: "100%", opacity: 0, duration: 0.3, ease: "power2.in" });
  };

  return (
    <div
      className={`relative group cursor-pointer border-brutal bg-[var(--paper)] ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* 4 borders for hover animation */}
      <div ref={topRef} className="absolute top-0 left-0 w-full h-[4px] bg-[var(--cyan)] scale-x-0 z-20" style={{ transformOrigin: "left" }} />
      <div ref={rightRef} className="absolute top-0 right-0 w-[4px] h-full bg-[var(--cyan)] scale-y-0 z-20" style={{ transformOrigin: "top" }} />
      <div ref={bottomRef} className="absolute bottom-0 right-0 w-full h-[4px] bg-[var(--cyan)] scale-x-0 z-20" style={{ transformOrigin: "right" }} />
      <div ref={leftRef} className="absolute bottom-0 left-0 w-[4px] h-full bg-[var(--cyan)] scale-y-0 z-20" style={{ transformOrigin: "bottom" }} />

      {/* Content wrapper */}
      <div className="relative w-full h-full overflow-hidden p-6">
        {children}

        {/* Slide-up overlay */}
        <div
          ref={overlayRef}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[var(--cyan)] p-4 flex flex-col justify-end transform translate-y-full opacity-0 z-10"
        >
          <div className="font-bold text-[var(--ink)] tracking-widest text-sm mb-2">
            [ METADATA ]
          </div>
          <div className="text-[var(--ink)] font-mono text-xs max-w-sm">
            EXPERIMENTAL TYPE SYSTEM INTERSECTION WITH STRUCTURAL GRID
          </div>
        </div>
      </div>
    </div>
  );
}
