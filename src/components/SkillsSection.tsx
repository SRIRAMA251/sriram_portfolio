"use client";

import { motion } from "framer-motion";
import {
  Blocks,
  Bot,
  Code2,
  Cpu,
  Database,
  GitMerge,
  LayoutTemplate,
  Search,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/lib/projects";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  drupal: Blocks,
  backend: Database,
  migration: GitMerge,
  frontend: LayoutTemplate,
  search: Search,
  tools: Wrench,
  "additional-cms": Cpu,
  "ai-tools": Bot,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-20 bg-[#0a0a0c] px-6 sm:px-10 lg:px-16 py-24 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#38bdf8]">
            <Code2 className="h-3.5 w-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
            Core engineering stack
            <span className="text-white/40"> &amp; CMS ecosystem.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed">
            Deep specialization in Drupal backend architecture, PHP, and
            large-scale migrations, complemented by frontend engineering, Apache
            Solr, AEM, and AI-assisted workflows.
          </p>
        </div>

        {/* Categorized Glass Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const isWide = category.id === "drupal";

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.05, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-xl hover:border-white/[0.16] transition-colors ${
                  isWide ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                      style={{ color: category.accent }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-white">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-white/40">
                    {category.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/75 group-hover:border-white/[0.12] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
