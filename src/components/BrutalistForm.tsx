"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import SplitType from "split-type";

export default function BrutalistForm() {
  const [errorMsg, setErrorMsg] = useState("");
  const svgRef = useRef<SVGRectElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  const handleFocus = () => {
    gsap.to(svgRef.current, {
      strokeDashoffset: 0,
      stroke: "var(--cyan)",
      duration: 0.6,
      ease: "power2.out"
    });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    gsap.to(svgRef.current, {
      strokeDashoffset: 1000,
      stroke: "var(--ink)",
      duration: 0.4,
    });

    if (!e.target.value) {
      setErrorMsg("FIELD IS REQUIRED.");
      // Trigger typewriter effect
      setTimeout(() => {
        if (!errorRef.current) return;
        const split = new SplitType(errorRef.current, { types: "chars" });
        gsap.fromTo(split.chars,
          { opacity: 0, autoAlpha: 0 },
          { opacity: 1, autoAlpha: 1, stagger: 0.05, duration: 0.1, ease: "steps(1)" }
        );
      }, 50);
    } else {
      setErrorMsg("");
    }
  };

  return (
    <section className="w-full border-brutal border-t-0 p-4 md:p-8 divider-brutal flex flex-col items-center justify-center min-h-[50vh]">
      <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-12">
        INITIATE_CONTACT
      </h2>

      <div className="w-full max-w-xl relative mb-8">
        {/* Actual Input */}
        <input
          type="email"
          placeholder="ENTER EMAIL ADDRESS_"
          className="w-full bg-transparent p-4 outline-none text-[var(--ink)] font-mono uppercase tracking-widest placeholder:text-[var(--ink)] placeholder:opacity-50 relative z-10"
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        {/* SVG Border overlay for stroke-dasharray animation */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
          <rect
            ref={svgRef}
            x="0" y="0" width="100%" height="100%"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="4"
            className="transition-colors"
            style={{
              strokeDasharray: 1000,
              strokeDashoffset: 1000
            }}
          />
        </svg>

        {/* Validation Message */}
        <div className="absolute -bottom-8 left-0 text-[var(--cyan)] font-bold text-xs font-mono uppercase h-6">
          <span ref={errorRef}>{errorMsg}</span>
        </div>
      </div>
    </section>
  );
}
