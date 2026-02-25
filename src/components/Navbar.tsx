"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const navItems = [
  { name: "HOME", href: "/" },
  { name: "PAMERAN", href: "/pameran" },
  { name: "TENTANG", href: "/tentang" },
  { name: "KONTAK", href: "/kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Scroll behavior for sticky active background solid
    const handleScroll = () => {
      if (!navRef.current) return;
      if (window.scrollY > 50) {
        gsap.to(navRef.current, { backgroundColor: "var(--paper)", duration: 0.3 });
      } else {
        gsap.to(navRef.current, { backgroundColor: "transparent", duration: 0.3 });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 flex justify-center py-0 transition-colors bg-[var(--paper)] border-b-[3px] border-[var(--ink)]"
    >
      <div className="flex border-x-[3px] border-[var(--ink)] w-full max-w-[1400px]">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className="relative group border-r-[1px] md:border-r-[3px] border-[var(--ink)] last:border-r-0 px-4 md:px-8 py-4 font-bold text-xs md:text-sm overflow-hidden flex-1 text-center"
            >
              {/* Cyan fill from left to right */}
              <div className="absolute inset-0 bg-[var(--cyan)] scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 z-0" />

              <span className="relative z-10 text-[var(--ink)] group-hover:text-[var(--paper)] transition-colors duration-300 uppercase tracking-widest font-black">
                {item.name}
              </span>

              {/* Active Indicator Line */}
              {isActive && (
                <div className="absolute bottom-0 left-0 w-full h-[4px] bg-[var(--ink)] z-20" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
