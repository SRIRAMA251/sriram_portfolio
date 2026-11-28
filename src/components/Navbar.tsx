"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/projects";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-40 px-5 sm:px-8 lg:px-12 pt-5 pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-7xl flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500 pointer-events-auto ${
          scrolled
            ? "bg-[#0a0a0c]/80 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
            : "bg-black/25 backdrop-blur-md border border-white/[0.05]"
        }`}
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-white"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e87c3e] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e87c3e]" />
          </span>
          <span className="tracking-wider uppercase text-xs font-mono text-white/90 group-hover:text-white transition-colors">
            {PROFILE.name}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wide text-white/65">
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#experience" className="hover:text-white transition-colors">
            Experience
          </a>
          <a href="#work" className="hover:text-white transition-colors">
            Projects
          </a>
          <a href="#education" className="hover:text-white transition-colors">
            Education
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="group inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] hover:bg-[#e87c3e] hover:text-black px-4 py-1.5 text-xs font-medium text-white border border-white/10 hover:border-[#e87c3e] transition-all duration-300"
        >
          <span>Contact Me</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </nav>
    </motion.header>
  );
}
