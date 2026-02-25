"use client";

import BrutalistForm from "@/components/BrutalistForm";
import TextScramble from "@/components/TextScramble";

export default function Kontak() {
  return (
    <main className="min-h-[100dvh] bg-[var(--paper)] text-[var(--ink)] flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[100vh]">

        {/* Left side structural context */}
        <div className="col-span-1 border-b-[1px] lg:border-b-0 lg:border-r-[1px] border-[var(--ink)] p-8 md:p-12 lg:p-24 flex flex-col justify-center relative">
          <div className="absolute top-24 left-12 text-xs font-mono opacity-50 uppercase tracking-widest">
            CONNECTION_NODE
          </div>
          <TextScramble
            text="INITIATE"
            className="text-[15vw] lg:text-[10vw] font-black tracking-tighter leading-none mix-blend-difference text-[var(--paper)]"
            scrub={false}
          />
          <TextScramble
            text="SEQUENCE"
            className="text-[15vw] lg:text-[10vw] font-black tracking-tighter leading-none mix-blend-difference text-[var(--paper)] mt-[-0.1em]"
            scrub={false}
          />
        </div>

        {/* Right side form block */}
        <div className="col-span-1 pt-12 lg:pt-0 flex items-center h-full">
          <div className="w-full">
            <BrutalistForm />
          </div>
        </div>
      </div>
    </main>
  );
}
