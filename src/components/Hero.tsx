"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextScramble from "@/components/TextScramble";

export default function Hero() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Animate the main structural block down slower than scroll (parallax depth)
    gsap.to(".hero-structure-box", {
      yPercent: 30, // Move it down as you scroll down
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    // Fade and scale the "VISIBLE" text specifically
    gsap.to(".hero-word-visible", {
      opacity: 0.2,
      scale: 0.9,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    // Make the decorative text float upwards faster
    gsap.to(".hero-decorative", {
      yPercent: -100,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom center",
        scrub: true,
      }
    });

  }, []);

  return (
    <section className="hero-section min-h-screen w-full flex flex-col justify-center px-4 md:px-12 divider-brutal pt-24 py-12 relative overflow-hidden bg-[var(--paper)]">

      {/* Decorative brutalist metadata top left */}
      <div className="hero-decorative absolute top-24 left-4 text-[12px] font-mono font-bold tracking-widest text-[var(--ink)]">
        RAW_TYPE_COLLECTIVE [EST.2026]<br />
        EXPERIMENTAL.TYPOGRAPHY<br />
        NO.BS.JUST.GRID
      </div>

      {/* Extreme 20vw typography requirement inside structured borders */}
      <div className="hero-structure-box flex flex-col w-full uppercase mt-32 border-y-[3px] border-[var(--ink)] bg-[var(--paper)] relative z-10 shrink-0">
        <div className="w-full flex justify-start leading-[0.8] border-b-[3px] border-[var(--ink)] py-2 bg-[var(--cyan)] text-[var(--ink)] mix-blend-multiply overflow-hidden hero-word-visible origin-left">
          <TextScramble
            text="VISIBLE"
            className="text-[15vw] lg:text-[20vw] font-black tracking-[-0.05em]"
            scrub={true}
          />
        </div>
        <div className="w-full flex justify-end leading-[0.8] py-2 overflow-hidden bg-[var(--ink)] text-[var(--paper)]">
          <TextScramble
            text="STRUCTURE"
            className="text-[15vw] lg:text-[20vw] font-black tracking-[-0.05em]"
            scrub={true}
          />
        </div>
      </div>

      {/* Intro text metadata bottom */}
      <div className="hero-decorative mt-24 md:w-1/2 ml-auto text-sm md:text-base border-t-[1px] border-[var(--ink)] pt-4 font-bold flex justify-between uppercase">
        <span>Systems → Frameworks</span>
        <span className="text-right">Aesthetics defined by the raw<br />technical bounds of the grid.</span>
      </div>

    </section>
  );
}
