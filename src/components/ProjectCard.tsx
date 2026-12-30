"use client";

import { useState } from "react";
import { ArrowUpRight, Award, Layers, Monitor } from "lucide-react";
import type { Project } from "@/data/portfolio";

export default function ProjectCard({ project }: { project: Project }) {
  const [view, setView] = useState<"preview" | "architecture">("preview");

  return (
    <article
      className={`relative overflow-hidden rounded-2xl border border-[#F5F2EB]/[0.08] bg-[#1C1917] p-6 transition hover:border-[#F5F2EB]/[0.14] sm:p-8 ${
        project.featured ? "shadow-[0_0_80px_-20px_rgba(217,155,82,0.14)]" : ""
      }`}
    >
      {/* Subtle amber ambient glow behind featured card */}
      {project.featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-56 w-96 rounded-full bg-[#D99B52]/[0.08] blur-3xl"
        />
      )}

      {/* Top Header & Optional Architecture Toggle */}
      <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#A8A29E]">
          <span>/ {project.category}</span>
          <span className="text-[#F5F2EB]/20">•</span>
          <span>{project.date}</span>
        </div>

        {project.architecture && (
          <div className="inline-flex rounded-lg border border-[#F5F2EB]/10 bg-[#141210] p-1 font-mono text-xs">
            <button
              onClick={() => setView("preview")}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1 transition ${
                view === "preview"
                  ? "bg-[#D99B52] font-medium text-[#141210]"
                  : "text-[#A8A29E] hover:text-[#F5F2EB]"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              Preview
            </button>
            <button
              onClick={() => setView("architecture")}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1 transition ${
                view === "architecture"
                  ? "bg-[#D99B52] font-medium text-[#141210]"
                  : "text-[#A8A29E] hover:text-[#F5F2EB]"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Architecture
            </button>
          </div>
        )}
      </div>

      {/* Media / Fallback Banner / Architecture Switcher */}
      <div className="relative z-10 mb-6 overflow-hidden rounded-xl border border-[#F5F2EB]/10 bg-[#141210]">
        {view === "architecture" && project.architecture ? (
          <div className="p-5 sm:p-7">
            <p className="mb-4 font-mono text-xs uppercase tracking-wider text-[#D99B52]">
              System Flow — Transactional Integrity
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.architecture.steps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-xl border border-[#F5F2EB]/10 bg-[#1C1917] p-4"
                >
                  <p className="mb-1.5 font-mono text-xs font-medium text-[#F5F2EB]">
                    {step.title}
                  </p>
                  <p className="text-xs leading-relaxed text-[#A8A29E]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-3 border-t border-[#F5F2EB]/10 pt-5 sm:grid-cols-2">
              {project.architecture.tradeoffs.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#D99B52]/20 bg-[#D99B52]/[0.05] p-4"
                >
                  <p className="mb-1 text-xs font-semibold text-[#D99B52]">
                    {item.title}
                  </p>
                  <p className="text-xs leading-relaxed text-[#A8A29E]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : project.image ? (
          <div
            className={
              project.featured
                ? "aspect-[16/9] w-full"
                : "aspect-[16/10] w-full"
            }
          >
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover object-top"
            />
          </div>
        ) : (
          <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden p-6 text-center">
            <div
              aria-hidden="true"
              className="hero-grid pointer-events-none absolute inset-0 opacity-70"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#D99B52]/10 blur-3xl"
            />
            <div className="relative z-10 flex flex-col items-center">
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D99B52]/30 bg-[#D99B52]/10 text-[#D99B52]">
                <Award className="h-5 w-5" />
              </span>
              <p className="mb-1.5 font-mono text-[11px] uppercase tracking-widest text-[#D99B52]">
                {project.visualFallback?.eyebrow ?? project.category}
              </p>
              <p className="font-serif text-2xl italic text-[#F5F2EB] sm:text-3xl">
                {project.visualFallback?.title ?? project.title}
              </p>
              {project.visualFallback?.subtitle && (
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#A8A29E]">
                  {project.visualFallback.subtitle}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Title & Badge */}
      <div className="relative z-10 mb-3 flex flex-wrap items-center gap-3">
        <h3 className="text-2xl font-semibold tracking-tight text-[#F5F2EB]">
          {project.title}
        </h3>
        <span className="rounded-full border border-[#D99B52]/30 bg-[#D99B52]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#D99B52]">
          {project.badge}
        </span>
      </div>

      {/* Tagline */}
      <p className="relative z-10 mb-5 max-w-3xl text-sm leading-relaxed text-[#A8A29E]">
        {project.tagline}
      </p>

      {/* Scannable Engineering Bullets */}
      <ul className="relative z-10 mb-6 space-y-2.5 text-sm leading-relaxed text-[#A8A29E]">
        {project.bullets.map((b) => (
          <li key={b.lead} className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B52]" />
            <span>
              <strong className="font-medium text-[#F5F2EB]">{b.lead}</strong>{" "}
              {b.text}
            </span>
          </li>
        ))}
      </ul>

      {/* Tech Stack Pills */}
      <div className="relative z-10 mb-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-[#F5F2EB]/[0.08] bg-[#141210] px-2.5 py-1 font-mono text-xs text-[#A8A29E]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="relative z-10 flex flex-wrap gap-3">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D99B52] px-4 py-2 text-xs font-semibold text-[#141210] transition hover:bg-[#e3a862]"
          >
            Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5F2EB]/15 bg-[#141210] px-4 py-2 text-xs font-medium text-[#F5F2EB] transition hover:border-[#F5F2EB]/30"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}
