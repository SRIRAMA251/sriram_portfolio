"use client";

import { useState } from "react";
import { Check, Copy, Globe, Linkedin, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/lib/projects";

export default function CraftAndContact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0a0a0c] px-6 sm:px-10 lg:px-16 pt-24 pb-12 border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 h-[380px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,124,62,0.16),transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-8 sm:p-14 backdrop-blur-xl text-center">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#e87c3e]">
            <Globe className="h-3.5 w-3.5" />
            {PROFILE.location}
          </span>

          <h2 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-white max-w-3xl mx-auto">
            Let&apos;s connect &amp; build resilient systems.
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-white/65 leading-relaxed">
            Open to discussions around enterprise CMS architecture, Drupal
            backend engineering, large-scale migrations, and full-stack software
            engineering roles.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#e87c3e] hover:bg-[#f08b50] px-7 py-3.5 text-sm font-medium text-black transition-all duration-300 shadow-[0_0_40px_rgba(232,124,62,0.35)]"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] px-5 py-3.5 font-mono text-xs text-white/85 transition-colors"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-white/60" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] px-5 py-3.5 font-mono text-xs text-white/85 transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#38bdf8]" />
              <span>{PROFILE.phone}</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] px-5 py-3.5 font-mono text-xs text-white/85 transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#38bdf8]" />
              <span>linkedin.com/in/sriram19</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-center text-xs font-mono text-white/40">
          <span>
            © 2026 {PROFILE.name} · {PROFILE.designation}
          </span>
        </div>
      </div>
    </footer>
  );
}
