"use client";

import { useRef } from "react";
import gsap from "gsap";
import SplitType from "split-type";

export default function Footer() {
  const btnRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const handleHover = () => {
    if (!textRef.current) return;

    // Scramble logic
    const chars = textRef.current.querySelectorAll('.char');
    if (chars.length === 0) {
      // if not split yet, split it
      const split = new SplitType(textRef.current, { types: 'chars' });
      if (!split.chars) return;
      animateScramble(split.chars);
    } else {
      animateScramble(Array.from(chars) as HTMLElement[]);
    }
  };

  const animateScramble = (chars: HTMLElement[]) => {
    if (tlRef.current) tlRef.current.kill();
    tlRef.current = gsap.timeline();

    const originalChars = chars.map(c => c.dataset.char || c.innerHTML);
    const symbols = "!<>-_\\/[]{}—=+*^?#________";

    // Set data-char if not exists
    chars.forEach((c, i) => { if (!c.dataset.char) c.dataset.char = originalChars[i]; });

    chars.forEach((char, index) => {
      const proxy = { p: 0 };
      tlRef.current!.to(proxy, {
        p: 100,
        duration: 0.6,
        ease: "none",
        onUpdate: () => {
          if (proxy.p >= 99) {
            char.innerHTML = originalChars[index];
          } else {
            char.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
          }
        }
      }, 0); // all start at same time or minimal stagger
    });
  };

  return (
    <footer className="w-full min-h-screen flex flex-col justify-between p-4 md:p-8 border-brutal border-t-0 bg-[var(--ink)] text-[var(--paper)]">
      <div className="flex justify-between items-start pt-24">
        <div className="text-xs font-mono uppercase tracking-widest opacity-50">
          RAW TYPE COLLECTIVE<br />
          HQ // JAKARTA, ID<br />
          LAT -6.2088 LON 106.8456
        </div>

        <button
          ref={btnRef}
          onMouseEnter={handleHover}
          className="border-[1px] border-[var(--paper)] px-8 py-4 uppercase font-bold text-sm tracking-widest hover:bg-[var(--cyan)] hover:border-[var(--cyan)] hover:text-[var(--ink)] transition-colors duration-300"
        >
          <span ref={textRef} className="invisible-while-hydration">DISPATCH_MESSAGE</span>
        </button>
      </div>

      <div className="w-full flex justify-center py-24">
        {/* Giant typography */}
        <h2 className="text-[12vw] font-black tracking-tighter leading-none text-center mix-blend-difference">
          RAW<br />TYPE
        </h2>
      </div>

      <div className="flex justify-between items-end border-t-[1px] border-[var(--paper)] pt-4 pb-2">
        <div className="text-xs font-mono">© 2026. ALL GRIDS RESERVED.</div>
        <div className="flex gap-4 text-xs font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-[var(--cyan)] transition-colors">INSTAGRAM</a>
          <a href="#" className="hover:text-[var(--cyan)] transition-colors">X_TWITTER</a>
        </div>
      </div>
    </footer>
  );
}
