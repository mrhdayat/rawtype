"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextScramble from "@/components/TextScramble";

export default function VerticalStory() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    // Parallax text
    gsap.to(".parallax-bg-text", {
      yPercent: 30, // Moves down slightly while scrolling down
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    // Fade up blocks
    const blocks = gsap.utils.toArray(".story-block");
    blocks.forEach((block: any) => {
      gsap.fromTo(block,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: block,
            start: "top 80%", // Trigger when top of block hits 80% down the viewport
            toggleActions: "play reverse play reverse",
          }
        }
      );
    });

  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[var(--ink)] text-[var(--paper)] py-32 border-b-[3px] border-[var(--ink)] overflow-hidden"
    >
      {/* Massive Background Parallax Text */}
      <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center opacity-10 overflow-hidden pointer-events-none z-0">
        <div className="parallax-bg-text text-[30vw] font-black leading-[0.7] tracking-tighter whitespace-nowrap text-[var(--paper)]">
          INTENT
        </div>
        <div className="parallax-bg-text text-[30vw] font-black leading-[0.7] tracking-tighter whitespace-nowrap text-[var(--paper)] mt-8">
          SYSTEM
        </div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12">

        {/* Block 1: Intent */}
        <div className="story-block col-span-1 md:col-span-8 md:col-start-2 border-l-[3px] border-[var(--paper)] pl-8 py-8 mb-24">
          <TextScramble
            text="01. INTENT"
            className="text-4xl md:text-7xl font-black mb-6 uppercase tracking-tighter border-b-[1px] border-[var(--paper)] inline-block pb-2"
            scrub={false}
          />
          <p className="text-xl md:text-3xl font-medium leading-relaxed max-w-3xl">
            Form follows function, but function is dictated by the precise constraints of the grid. We build digital brutalism that refuses to hide its skeletal structure.
          </p>
        </div>

        {/* Decorative Divider */}
        <div className="col-span-1 flex justify-center items-center md:hidden mb-24 opacity-50">
          <div className="w-full h-[1px] bg-[var(--paper)]"></div>
        </div>

        {/* Block 2: Image & System */}
        <div className="story-block col-span-1 md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

          {/* Image Side */}
          <div className="relative h-[60vh] w-full border-[3px] border-[var(--paper)] p-2 bg-[var(--ink)]">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
              alt="Industrial Architecture"
              className="w-full h-full object-cover grayscale opacity-80"
            />
            {/* Crosshair decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-[1px] border-[var(--paper)] mix-blend-difference z-10"></div>
          </div>

          {/* Text Side */}
          <div className="flex flex-col justify-center border-r-[3px] border-[var(--paper)] pr-8 py-8 items-end text-right">
            <TextScramble
              text="02. SYSTEM"
              className="text-4xl md:text-7xl font-black mb-6 uppercase tracking-tighter border-b-[1px] border-[var(--paper)] inline-block pb-2"
              scrub={false}
            />
            <p className="text-xl md:text-3xl font-medium leading-relaxed max-w-2xl bg-[var(--paper)] text-[var(--ink)] p-6">
              No gradients. No soft shadows. No rounded corners. Only the raw unadulterated interaction of monochrome pixels and stark high-contrast boundaries.
            </p>
          </div>
        </div>

        {/* Block 3: The Marquee Statement */}
        <div className="story-block col-span-1 md:col-span-10 md:col-start-2 mt-32 text-center border-y-[3px] border-[var(--paper)] py-16 bg-[var(--cyan)] selection:bg-[var(--ink)] selection:text-[var(--paper)]">
          <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-[var(--ink)] mix-blend-multiply">
            RESISTANCE IS FUTILE.
          </h2>
        </div>

      </div>

    </section>
  );
}
