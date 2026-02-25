"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // We handle the loading sequence purely with GSAP and React state
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Glitch effect at the end
          gsap.to(containerRef.current, {
            x: () => (Math.random() > 0.5 ? 2 : -2),
            duration: 0.05,
            yoyo: true,
            repeat: 5,
            onComplete: () => {
              gsap.to(containerRef.current, {
                opacity: 0,
                duration: 0.1, // harsh cut
                delay: 0.2,
                onComplete: onComplete
              });
            }
          });
        }
      });

      // Animate the counter from 0 to 100
      tl.to({ val: 0 }, {
        val: 100,
        duration: 2.5,
        ease: "power2.out",
        onUpdate: function () {
          setProgress(Math.round(this.targets()[0].val));
        }
      }, 0);

      // We animate underlines of "RAW TYPE" by faking it with custom elements inside letters later
      // But for now, we just fade in letters staggered
      if (textRef.current) {
        const chars = textRef.current.querySelectorAll('.char');
        const underlines = textRef.current.querySelectorAll('.underline-anim');

        tl.fromTo(chars,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, stagger: 0.1, ease: "power1.out" },
          0.5
        );

        tl.to(underlines, {
          scaleX: 1,
          duration: 0.2,
          stagger: 0.05,
          ease: "power2.out"
        }, "-=0.2");
      }
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  const rawTypeChars = "RAW TYPE".split("");

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-[var(--paper)] flex flex-col items-center justify-center border-[12px] border-[var(--ink)]"
    >
      <div className="absolute top-4 left-4 text-xs font-bold tracking-widest text-[var(--ink)]">
        SYSTEM.INIT
      </div>

      <div className="flex flex-col items-center">
        <h1
          ref={textRef}
          className="text-6xl md:text-8xl lg:text-[10vw] font-black tracking-tighter text-[var(--ink)] flex gap-2 md:gap-4 overflow-hidden"
        >
          {rawTypeChars.map((char, i) => (
            <span key={i} className="relative char inline-block">
              {char === " " ? "\u00A0" : char}
              {/* Underline grow effect */}
              {char !== " " && (
                <span className="absolute bottom-[-10%] left-0 w-full h-[8%] bg-[var(--cyan)] scale-x-0 origin-left underline-anim" />
              )}
            </span>
          ))}
        </h1>

        <div className="mt-8 text-sm md:text-base font-bold text-[var(--ink)] flex gap-4 items-center">
          <span className="w-8 h-[2px] bg-[var(--ink)] inline-block" />
          <span ref={counterRef} className="w-[3ch] text-right">{progress}</span>
          <span>%</span>
          <span className="w-8 h-[2px] bg-[var(--ink)] inline-block" />
        </div>
      </div>

      <div className="absolute bottom-4 right-4 text-xs font-bold tracking-widest text-[var(--ink)]">
        VISIBLE.STRUCTURE
      </div>
    </div>
  );
}
