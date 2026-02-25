"use client";

import TextScramble from "@/components/TextScramble";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import SplitType from "split-type";

export default function Tentang() {
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    // Split text for precise GSAP reveal
    const split = new SplitType(textRef.current, { types: 'lines,words' });

    gsap.from(split.words, {
      y: "100%",
      opacity: 0,
      duration: 0.8,
      stagger: 0.02,
      ease: "power3.out",
      delay: 0.2
    });

    return () => split.revert();
  }, []);

  return (
    <main className="min-h-screen bg-[var(--paper)] text-[var(--ink)] pt-24 flex flex-col items-center">
      <div className="w-full max-w-7xl px-4 md:px-12 py-12">

        {/* Giant header */}
        <h1 className="text-[12vw] font-black uppercase tracking-tighter mix-blend-difference text-[var(--paper)] mb-12">
          THE <br /> COLLECTIVE
        </h1>

        {/* Philosophy grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 border-t-[1px] border-[var(--ink)] pt-12 mt-12">
          <div className="text-sm font-bold tracking-widest uppercase opacity-50">
            [01. MANIFESTO]
          </div>

          <div className="flex flex-col gap-12">
            <p ref={textRef} className="text-xl md:text-4xl font-mono leading-tight uppercase font-medium">
              We reject artificial smoothness. We build visible structures where the underlying framework is the aesthetic. No superfluous decoration. Only necessary geometry.
            </p>

            <div className="grid grid-cols-2 gap-8 border-t-[1px] border-[var(--ink)] pt-8">
              <div>
                <h3 className="font-bold mb-4 uppercase text-sm mix-blend-difference text-[var(--paper)]">Principles</h3>
                <ul className="text-xs space-y-2 opacity-80 uppercase tracking-widest">
                  <li>01. Radical Transparency</li>
                  <li>02. System over Style</li>
                  <li>03. Function Dictates Form</li>
                  <li>04. Embrace the Grid</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4 uppercase text-sm mix-blend-difference text-[var(--paper)]">Capabilities</h3>
                <ul className="text-xs space-y-2 opacity-80 uppercase tracking-widest">
                  <li>Engineering</li>
                  <li>Typography</li>
                  <li>Interaction</li>
                  <li>Brand Systems</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
