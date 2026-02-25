"use client";

import ProjectGallery from "@/components/ProjectGallery";
import TextScramble from "@/components/TextScramble";

export default function Pameran() {
  return (
    <main className="min-h-screen relative bg-[var(--paper)] text-[var(--ink)] pt-24">
      {/* Header section with scrambling title */}
      <section className="px-4 md:px-12 py-12 border-b-[1px] border-[var(--ink)]">
        <div className="w-full flex justify-between items-end">
          <TextScramble
            text="ARCHIVE_INDEX"
            className="text-[10vw] font-black tracking-tighter leading-none text-[var(--paper)] mix-blend-difference"
            scrub={false}
          />
          <div className="text-right text-[10px] md:text-sm font-bold uppercase tracking-widest max-w-[200px]">
            Comprehensive Logs of Structural Output [2024-2026]
          </div>
        </div>
      </section>

      {/* Reuse the ProjectGallery component for the heavy lifting */}
      <ProjectGallery />
    </main>
  );
}
