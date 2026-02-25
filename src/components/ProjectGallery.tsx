"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { Flip } from "gsap/all";
import HoverBorderCard from "@/components/HoverBorderCard";

const projects = [
  { id: 1, title: "VOID.SYS", category: "DIGITAL", size: "col-span-1 row-span-2", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" },
  { id: 2, title: "MANIFESTO", category: "PRINT", size: "col-span-2 row-span-1", img: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=2488&auto=format&fit=crop" },
  { id: 3, title: "ANTI_FASHION", category: "BRAND", size: "col-span-1 row-span-1", img: "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?q=80&w=2600&auto=format&fit=crop" },
  { id: 4, title: "SONIC_ARCHIVE", category: "DIGITAL", size: "col-span-1 row-span-1", img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2600&auto=format&fit=crop" },
  { id: 5, title: "BRUTAL.X", category: "BRAND", size: "col-span-2 row-span-2", img: "https://images.unsplash.com/photo-1621360841013-c76831f13b63?q=80&w=2602&auto=format&fit=crop" },
  { id: 6, title: "INDEX_01", category: "PRINT", size: "col-span-1 row-span-1", img: "https://images.unsplash.com/photo-1506259091721-347e791bab0f?q=80&w=2600&auto=format&fit=crop" },
];

const categories = ["ALL", "DIGITAL", "PRINT", "BRAND"];

export default function ProjectGallery() {
  const [filter, setFilter] = useState("ALL");
  const galleryRef = useRef<HTMLDivElement>(null);

  // Register GSAP Flip once
  useEffect(() => {
    gsap.registerPlugin(Flip);
  }, []);

  const handleFilter = (cat: string) => {
    if (filter === cat) return;

    // GSAP Flip animation
    const state = Flip.getState(".project-item");
    setFilter(cat);

    // After state update, we use a timeout or requestAnimationFrame to run Flip
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.6,
        ease: "power2.inOut",
        stagger: 0.05,
        absolute: true, // handles position absolute during flip
        onEnter: elements => gsap.fromTo(elements, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4 }),
        onLeave: elements => gsap.to(elements, { opacity: 0, scale: 0.9, duration: 0.4 })
      });
    });
  };

  const filteredProjects = projects.filter(p => filter === "ALL" || p.category === filter);

  return (
    <section className="min-h-screen border-brutal border-t-0 p-4 md:p-8 pt-24 divider-brutal">
      <div className="flex flex-col md:flex-row justify-between mb-12 items-start md:items-end">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mix-blend-difference mb-8 md:mb-0">
          SELECTED.WORKS
        </h2>

        {/* Filters */}
        <div className="flex gap-4 border-brutal p-2 bg-[var(--paper)]">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              className={`text-xs md:text-sm font-bold tracking-widest px-4 py-2 transition-colors duration-300 ${filter === cat
                ? "bg-[var(--cyan)] text-[var(--ink)]"
                : "hover:bg-[var(--ink)] hover:text-[var(--paper)] text-[var(--ink)]"
                }`}
            >
              [{cat}]
            </button>
          ))}
        </div>
      </div>

      <div
        ref={galleryRef}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]"
      >
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className={`project-item ${project.size} `}
            data-flip-id={`project-${project.id}`}
          >
            <HoverBorderCard className="group h-full flex flex-col justify-between p-6 overflow-hidden relative">
              <div className="opacity-50 text-xs font-bold tracking-widest relative z-20 mix-blend-difference text-[var(--paper)]">
                ID: {String(project.id).padStart(4, '0')}
              </div>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter break-words relative z-20 mix-blend-difference text-[var(--paper)]">
                {project.title}
              </h3>

              {/* Unsplash Image Background */}
              <div className="absolute inset-0 z-0 bg-[var(--ink)]">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>
            </HoverBorderCard>
          </div>
        ))}
      </div>
    </section>
  );
}
