"use client";

import { useEffect, useRef } from "react";
import SplitType from "split-type";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function TextScramble({
  text,
  className = "",
  scrub = false
}: {
  text: string,
  className?: string,
  scrub?: boolean
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!textRef.current || !containerRef.current) return;

    // Split the text into characters via SplitType
    // This physically wraps characters in <div> elements with class .char
    const split = new SplitType(textRef.current, { types: 'chars' });
    const chars = split.chars;

    if (!chars || chars.length === 0) return;

    // Save the target (final) characters
    const originalChars = chars.map(c => c.innerHTML);
    const symbols = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&_+-=0123456789";

    const ctx = gsap.context(() => {
      // Configuration for scrollTrigger if scrub is requested
      const triggerConfig = scrub ? {
        trigger: containerRef.current,
        start: "top 90%",
        end: "bottom 30%",
        scrub: 1,
      } : {
        trigger: containerRef.current,
        start: "top 80%",
      };

      chars.forEach((char, index) => {
        // A proxy object to hold the tween's progress
        const proxy = { p: 0 };
        gsap.to(proxy, {
          p: 100,
          scrollTrigger: triggerConfig as any,
          duration: scrub ? undefined : 1.5,
          delay: scrub ? 0 : index * 0.02, // Stagger defined by brief "0.02 detik"
          ease: "none",
          onUpdate: () => {
            // 100 p means fully finished decoding
            if (proxy.p >= 99) {
              char.innerHTML = originalChars[index];
            } else {
              // If it's a space, keep the space
              if (originalChars[index] === " ") {
                char.innerHTML = "&nbsp;";
              } else {
                // Random scramble
                char.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
              }
            }
          }
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [text, scrub]);

  return (
    <div ref={containerRef} className={className}>
      <div ref={textRef} className="invisible-while-hydration">
        {text}
      </div>
    </div>
  );
}
