"use client";

import { motion } from "framer-motion";
import { UserCheck } from "lucide-react";
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS } from "@/lib/projects";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-20 bg-[#0a0a0c] px-6 sm:px-10 lg:px-16 py-24 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column — Positioning & Key Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#e87c3e]">
              <UserCheck className="h-3.5 w-3.5" />
              <span>About Me</span>
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-white">
              Enterprise CMS engineering
              <span className="text-white/45"> with full-stack breadth.</span>
            </h2>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.025] px-5 py-4 backdrop-blur-lg"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                    {item.label}
                  </div>
                  <div className="mt-1 text-sm font-medium text-white/90">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Scannable Professional Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 sm:p-10 backdrop-blur-xl"
          >
            <div className="space-y-5 text-sm sm:text-base text-white/75 leading-relaxed">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap gap-2">
              {[
                "Technical Ownership",
                "Drupal 7 → 10 / 11 Migrations",
                "WordPress → Drupal",
                "Coupled & Decoupled CMS",
                "AEM + React.js",
                "AI-Assisted Engineering",
              ].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/[0.09] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/75"
                >
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
