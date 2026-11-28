"use client";

import { useState, MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles, X } from "lucide-react";
import { PROJECTS, ProjectCaseStudy } from "@/lib/projects";

type FilterCategory = "All" | "Drupal" | "Migration" | "AEM";
const CATEGORIES: FilterCategory[] = ["All", "Drupal", "Migration", "AEM"];

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectCaseStudy;
  index: number;
  onSelect: (project: ProjectCaseStudy) => void;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-xl transition-colors duration-500 hover:border-white/[0.18] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e87c3e]"
    >
      {/* Dynamic cursor-tracked glass spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, ${project.accent}22, transparent 45%)`,
        }}
      />

      {/* Card Content */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          {/* Top Metadata Pills */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[11px] tracking-wider text-white/90">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              {project.index} / {project.badge.toUpperCase()}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-white/70">
              {project.period}
            </span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/45">
                {project.role}
              </span>
              <h3 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                {project.title}
              </h3>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 group-hover:border-[#e87c3e]/60 group-hover:bg-[#e87c3e] group-hover:text-black">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Bottom Stack & Action Row */}
        <div className="mt-7 pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-wide text-white/70"
              >
                {tech}
              </span>
            ))}
          </div>

          <span className="font-mono text-[11px] text-white/50 group-hover:text-[#e87c3e] transition-colors">
            View Details →
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroups.includes(activeCategory));

  return (
    <section
      id="work"
      className="relative z-20 bg-[#0a0a0c] px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-white/[0.06]"
    >
      {/* Subtle Ambient Background Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-[820px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,124,62,0.08),transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#e87c3e]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Enterprise Projects // 2023 — Present</span>
            </div>
            <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-white">
              Migrations &amp; platforms
              <span className="text-white/40"> in production.</span>
            </h2>
          </div>

          {/* Glass Category Switcher */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5 backdrop-blur-xl self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-white/55 hover:text-white/85"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/[0.12] border border-white/15"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Glassmorphic Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-lg"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#111115]/95 shadow-[0_32px_120px_rgba(0,0,0,0.9)]"
            >
              {/* Modal Content */}
              <div className="p-6 sm:p-10 relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#e87c3e]">
                    <span>{selectedProject.index}</span>
                    <span>•</span>
                    <span>{selectedProject.badge}</span>
                    <span>•</span>
                    <span className="text-white/65">{selectedProject.period}</span>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 hover:bg-white hover:text-black transition-colors backdrop-blur-md"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  {selectedProject.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-[#38bdf8]">
                  {selectedProject.role} — {selectedProject.architecture}
                </p>
                <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                  {selectedProject.description}
                </p>

                {/* Role & Contributions */}
                <div className="mt-7 grid grid-cols-1 gap-5">
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-widest text-white/90 mb-3 flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-[#e87c3e]" />
                      Role &amp; Responsibilities
                    </h4>
                    <ul className="space-y-2 text-sm text-white/70 leading-relaxed">
                      {selectedProject.responsibilities.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#e87c3e]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-widest text-white/90 mb-3 flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-[#38bdf8]" />
                      Key Technical Contributions
                    </h4>
                    <ul className="space-y-2 text-sm text-white/70 leading-relaxed">
                      {selectedProject.contributions.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Stack Breakdown (Backend / Migration / Frontend / AEM) */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedProject.stackBreakdown.map((group) => (
                    <div
                      key={group.label}
                      className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-white/50 mb-2.5">
                        {group.label}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-white/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
