"use client";

import { useState } from "react";
import {
  MotionValue,
  motion,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, Linkedin, Mail, Phone } from "lucide-react";
import { TOTAL_FRAMES } from "@/lib/frames";
import { PROFILE } from "@/lib/projects";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
  loadedCount: number;
}

export default function Overlay({ scrollYProgress, loadedCount }: OverlayProps) {
  const [heroInteractive, setHeroInteractive] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const shouldBeInteractive = latest < 0.18;
    if (shouldBeInteractive !== heroInteractive) {
      setHeroInteractive(shouldBeInteractive);
    }
  });

  // Section 1 (0% scroll): Center — visible at start, fades & drifts upward as scroll begins
  const s1Opacity = useTransform(scrollYProgress, [0, 0.14, 0.24], [1, 1, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.24], [0, -90]);
  const s1Scale = useTransform(scrollYProgress, [0, 0.24], [1, 0.96]);

  // Section 2 (30% scroll): Left aligned — glides up with parallax offset
  const s2Opacity = useTransform(
    scrollYProgress,
    [0.2, 0.29, 0.42, 0.51],
    [0, 1, 1, 0]
  );
  const s2Y = useTransform(scrollYProgress, [0.2, 0.51], [80, -80]);

  // Section 3 (60% scroll): Right aligned — counter-parallax motion
  const s3Opacity = useTransform(
    scrollYProgress,
    [0.5, 0.59, 0.74, 0.84],
    [0, 1, 1, 0]
  );
  const s3Y = useTransform(scrollYProgress, [0.5, 0.84], [90, -70]);

  // Section 4 (Outro transition at ~88%): Centered prompt into Profile & Work
  const s4Opacity = useTransform(
    scrollYProgress,
    [0.82, 0.9, 0.98],
    [0, 1, 0.85]
  );
  const s4Y = useTransform(scrollYProgress, [0.82, 0.98], [45, 0]);

  // Scroll cue fades out immediately on first scroll
  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  // Frame telemetry & progress bar
  const frameNumber = useTransform(scrollYProgress, (v) =>
    String(
      Math.min(TOTAL_FRAMES, Math.max(1, Math.round(v * (TOTAL_FRAMES - 1)) + 1))
    ).padStart(3, "0")
  );
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const preloadPercent = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-8">
      {/* Subtle architectural vignette overlays for contrast & seamless edge blending */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/60 via-transparent to-[#0a0a0c]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(10,10,12,0.75)_100%)]"
      />

      {/* Section 1 — 0% Scroll (Centered Hero) */}
      <motion.section
        style={{ opacity: s1Opacity, y: s1Y, scale: s1Scale }}
        className={`relative z-10 my-auto flex flex-col items-center text-center max-w-4xl mx-auto pt-10 ${
          heroInteractive ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/45 px-4 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e87c3e]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/85">
            {PROFILE.experienceYears} · {PROFILE.location}
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-semibold tracking-[-0.035em] leading-[0.95] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
          {PROFILE.name}
          <span className="block mt-2.5 text-2xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] bg-gradient-to-r from-white via-white/95 to-[#e87c3e] bg-clip-text text-transparent">
            {PROFILE.designation}
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-sm sm:text-base text-white/75 font-normal leading-relaxed drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
          Software Engineer with 3+ years of enterprise CMS experience building
          scalable <span className="text-white font-medium">Drupal 7–11</span>{" "}
          backends, <span className="text-white font-medium">PHP</span> custom
          modules, large-scale migrations, and{" "}
          <span className="text-white font-medium">
            Adobe Experience Manager (AEM)
          </span>{" "}
          solutions.
        </p>

        {/* Primary Action Buttons & Contact Links */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-[#e87c3e] hover:bg-[#f08b50] px-6 py-2.5 text-xs sm:text-sm font-medium text-black transition-all duration-300 shadow-[0_0_32px_rgba(232,124,62,0.35)]"
          >
            <span>View Projects</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 hover:bg-white/10 px-6 py-2.5 text-xs sm:text-sm font-medium text-white backdrop-blur-md transition-colors"
          >
            <span>Contact Me</span>
          </a>

          <div className="flex items-center gap-2 pl-1">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Sriram A"
              title={PROFILE.email}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/80 hover:border-[#e87c3e] hover:text-white backdrop-blur-md transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/80 hover:border-[#38bdf8] hover:text-white backdrop-blur-md transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              aria-label="Call Sriram A"
              title={PROFILE.phone}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/80 hover:border-white/40 hover:text-white backdrop-blur-md transition-colors"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.section>

      {/* Section 2 — 30% Scroll (Left Aligned) */}
      <motion.section
        style={{ opacity: s2Opacity, y: s2Y }}
        className="absolute inset-y-0 left-6 sm:left-12 lg:left-20 z-10 flex flex-col justify-center max-w-xl pr-6"
      >
        <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c]/60 p-6 sm:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#e87c3e]">
            01 // Enterprise CMS &amp; Migrations
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-white">
            Drupal 7 to 11 migrations at scale.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
            Leading technical ownership of custom PHP modules, Migration API
            plugins, Services, Dependency Injection, and Apache Solr 9 indexing.
          </p>
        </div>
      </motion.section>

      {/* Section 3 — 60% Scroll (Right Aligned) */}
      <motion.section
        style={{ opacity: s3Opacity, y: s3Y }}
        className="absolute inset-y-0 right-6 sm:right-12 lg:right-20 z-10 flex flex-col justify-center items-end text-right max-w-xl pl-6"
      >
        <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c]/60 p-6 sm:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#38bdf8]">
            02 // Cross-Platform Engineering
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-white">
            Drupal, AEM &amp; modern frontends.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
            Delivering coupled &amp; decoupled Drupal, WordPress-to-Drupal
            migrations, AEM with Java &amp; React.js, and AI-accelerated
            engineering.
          </p>
        </div>
      </motion.section>

      {/* Section 4 — Outro Cue into About, Skills & Experience */}
      <motion.section
        style={{ opacity: s4Opacity, y: s4Y }}
        className="absolute inset-x-0 bottom-24 z-10 flex flex-col items-center text-center px-6"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/60">
          Explore Background, Skills &amp; Work
        </span>
        <div className="mt-3 h-10 w-[1px] bg-gradient-to-b from-[#e87c3e] to-transparent" />
      </motion.section>

      {/* Bottom Telemetry Bar */}
      <div className="relative z-10 mt-auto mx-auto w-full max-w-7xl flex items-end justify-between gap-4 pb-1">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-widest text-white/55">
          <span>FRAME</span>
          <motion.span className="text-white/90 tabular-nums">
            {frameNumber}
          </motion.span>
          <span className="text-white/30">/</span>
          <span className="tabular-nums">{TOTAL_FRAMES}</span>
          {preloadPercent < 100 && (
            <span className="ml-2 hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 text-[10px] text-[#e87c3e]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e87c3e] animate-pulse" />
              PRELOADING {preloadPercent}%
            </span>
          )}
        </div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="hidden sm:flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/60">
            Scroll to explore
          </span>
          <div className="h-7 w-4 rounded-full border border-white/25 flex justify-center p-1">
            <motion.span
              animate={{ y: [0, 8, 0], opacity: [0.9, 0.25, 0.9] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-[#e87c3e]"
            />
          </div>
        </motion.div>

        {/* Scroll Progress Hairline */}
        <div className="flex items-center gap-3">
          <span className="hidden md:inline font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
            Sequence Progress
          </span>
          <div className="h-[2px] w-24 sm:w-32 overflow-hidden rounded-full bg-white/15">
            <motion.div
              style={{ scaleX: progressScaleX, transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#e87c3e] to-[#38bdf8]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
