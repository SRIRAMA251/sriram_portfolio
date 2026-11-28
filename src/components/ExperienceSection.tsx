"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, EXPERIENCE_ROLES } from "@/lib/projects";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-20 bg-[#0a0a0c] px-6 sm:px-10 lg:px-16 py-24 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Experience Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#e87c3e]">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Career Progression // UST Global</span>
          </div>
          <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
            Professional experience
            <span className="text-white/40"> &amp; ownership.</span>
          </h2>
        </div>

        {/* Chronological Timeline */}
        <div className="relative pl-6 sm:pl-9 border-l border-white/[0.1] space-y-10">
          {EXPERIENCE_ROLES.map((item, roleIdx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{
                duration: 0.6,
                delay: roleIdx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Timeline Node Marker */}
              <span
                className={`absolute -left-[31px] sm:-left-[43px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                  item.current
                    ? "border-[#e87c3e] bg-[#e87c3e] shadow-[0_0_16px_rgba(232,124,62,0.8)]"
                    : "border-white/30 bg-[#0a0a0c]"
                }`}
              />

              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8 backdrop-blur-xl">
                {/* Role Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-6 border-b border-white/[0.07]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#e87c3e]">
                        {item.company}
                      </span>
                      {item.current && (
                        <span className="rounded-full border border-[#e87c3e]/40 bg-[#e87c3e]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#e87c3e]">
                          Current Role
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      {item.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-white/60">
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-white/80">
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-white/45" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm text-white/70 leading-relaxed">
                  {item.summary}
                </p>

                {/* Projects under this role */}
                <div className="mt-6 space-y-4">
                  {item.projects.map((proj) => (
                    <div
                      key={proj.name}
                      className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <h4 className="text-sm sm:text-base font-semibold text-white">
                          {proj.name}
                        </h4>
                        <span className="self-start sm:self-auto rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-[#38bdf8]">
                          {proj.architecture}
                        </span>
                      </div>

                      <ul className="space-y-2">
                        {proj.highlights.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-white/65 leading-relaxed"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#e87c3e]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Education Band */}
        <motion.div
          id="education"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8 backdrop-blur-xl"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#38bdf8]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38bdf8]">
                  Education
                </span>
                <h3 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  {EDUCATION.institution}
                </h3>
                <p className="mt-1 text-sm sm:text-base text-white/70">
                  {EDUCATION.degree}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-white/80">
                {EDUCATION.period}
              </span>
              <span className="rounded-full border border-[#e87c3e]/35 bg-[#e87c3e]/10 px-4 py-2 text-[#e87c3e] font-medium">
                CGPA: {EDUCATION.cgpa}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
