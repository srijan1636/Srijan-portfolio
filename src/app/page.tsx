"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  BookOpen,
  Command,
  Award,
  GraduationCap,
} from "lucide-react";
import CursorGlow from "@/components/CursorGlow";
import CommandPalette from "@/components/CommandPalette";
import ProjectCard from "@/components/ProjectCard";
import {
  PROFILE,
  TECH_STACK,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
} from "@/data/portfolio";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Home() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const featuredProject = PROJECTS.find((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <div className="relative min-h-screen bg-[#141210] text-[#F5F2EB]">
      <CursorGlow />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />

      {/* Top Ambient Hero Grid + Soft Warm Amber Glow */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[620px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-140px] h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#D99B52]/[0.07] blur-[120px]"
      />

      {/* Sticky Minimal Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#F5F2EB]/[0.08] bg-[#141210]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F5F2EB]/15 bg-[#1C1917] font-mono text-xs font-semibold text-[#F5F2EB]">
              {PROFILE.initials}
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-[#F5F2EB]">
                {PROFILE.name}
              </p>
              <p className="hidden font-mono text-[10px] tracking-wider text-[#A8A29E] sm:block">
                {PROFILE.roleShort}
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-[#A8A29E] md:flex">
            <a href="#about" className="transition hover:text-[#F5F2EB]">
              About
            </a>
            <a href="#work" className="transition hover:text-[#F5F2EB]">
              Work
            </a>
            <a href="#experience" className="transition hover:text-[#F5F2EB]">
              Experience
            </a>
            <a href="#education" className="transition hover:text-[#F5F2EB]">
              Education
            </a>
            <a href="#contact" className="transition hover:text-[#F5F2EB]">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setCmdOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#F5F2EB]/10 bg-[#1C1917] px-3 py-1.5 font-mono text-xs text-[#A8A29E] transition hover:border-[#F5F2EB]/25 hover:text-[#F5F2EB]"
              aria-label="Open command palette"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="rounded bg-[#141210] px-1.5 py-0.5 text-[10px] text-[#A8A29E]">
                ⌘K
              </kbd>
            </button>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-[#F5F2EB]/15 bg-[#1C1917] px-3.5 py-1.5 text-xs font-medium text-[#F5F2EB] transition hover:border-[#D99B52]/50"
            >
              Resume
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6">
        {/* HERO SECTION */}
        <section className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5F2EB]/10 bg-[#1C1917] px-3.5 py-1.5 font-mono text-xs text-[#A8A29E]">
              <span className="h-2 w-2 rounded-full bg-[#D99B52]" />
              {PROFILE.status}
            </div>

            <h1 className="mb-4 text-5xl font-bold tracking-tight text-[#F5F2EB] sm:text-6xl">
              {PROFILE.name}
            </h1>

            <p className="mb-6 text-2xl font-medium leading-snug text-[#F5F2EB] sm:text-3xl">
              {PROFILE.headlinePrefix}
              <span className="font-serif italic font-normal text-[#D99B52]">
                {PROFILE.headlineHighlight1}
              </span>
              {PROFILE.headlineMiddle}
              <span className="font-serif italic font-normal text-[#D99B52]">
                {PROFILE.headlineHighlight2}
              </span>
              .
            </p>

            <p className="mb-8 max-w-xl text-base leading-relaxed text-[#A8A29E]">
              {PROFILE.bio}
            </p>

            {/* Primary Hero CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D99B52] px-5 py-2.5 text-sm font-semibold text-[#141210] transition hover:bg-[#e3a862]"
              >
                View Projects <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F5F2EB]/15 bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-[#F5F2EB] transition hover:border-[#F5F2EB]/30"
              >
                <FileText className="h-4 w-4 text-[#A8A29E]" />
                Resume
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F5F2EB]/15 bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-[#F5F2EB] transition hover:border-[#F5F2EB]/30"
              >
                <GithubIcon className="h-4 w-4 text-[#A8A29E]" />
                GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F5F2EB]/15 bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-[#F5F2EB] transition hover:border-[#F5F2EB]/30"
              >
                <LinkedinIcon className="h-4 w-4 text-[#A8A29E]" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Compact Portrait Window */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-[#F5F2EB]/10 bg-[#1C1917] shadow-2xl">
              <div className="flex items-center border-b border-[#F5F2EB]/[0.08] px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F5F2EB]/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F5F2EB]/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D99B52]/80" />
                </div>
              </div>
              <div className="aspect-[4/4.3] w-full bg-[#141210]">
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 01 / ABOUT & TECH STACK */}
        <section
          id="about"
          className="scroll-mt-24 border-t border-[#F5F2EB]/[0.08] py-20"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#D99B52]">
                — 01 / About
              </p>
              <h2 className="mb-6 text-3xl font-bold leading-tight text-[#F5F2EB] sm:text-4xl">
                I build{" "}
                <span className="font-serif italic font-normal text-[#D99B52]">
                  transactional backends
                </span>
                ,{" "}
                <span className="font-serif italic font-normal text-[#D99B52]">
                  full-stack apps
                </span>
                , and{" "}
                <span className="font-serif italic font-normal text-[#D99B52]">
                  data systems
                </span>
                .
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-[#A8A29E] sm:text-base">
                <p>
                  My engineering work spans full-stack web applications, backend
                  systems, and data workflows. I&apos;m a strong believer in
                  building what users actually need rather than engineering in
                  isolation, focusing on practical software that solves real
                  problems.
                </p>
                <p>
                  Outside of code, I have led VIT Bhopal&apos;s Microsoft
                  Technical Club as a Lead for developers, and been part of
                  weekly StartupParty roundtables discussing early-stage
                  products, business models, and growth.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#F5F2EB]/[0.08] bg-[#1C1917] p-6 sm:p-7">
                <p className="mb-5 font-mono text-xs uppercase tracking-widest text-[#A8A29E]">
                  Tech Stack
                </p>
                <div className="space-y-5">
                  {TECH_STACK.map((group) => (
                    <div key={group.category}>
                      <p className="mb-2 text-xs font-medium text-[#A8A29E]">
                        {group.category}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-[#F5F2EB]/[0.08] bg-[#141210] px-2.5 py-1 font-mono text-xs text-[#F5F2EB]/90 transition hover:border-[#D99B52]/40"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / SELECTED WORK */}
        <section
          id="work"
          className="scroll-mt-24 border-t border-[#F5F2EB]/[0.08] py-20"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#D99B52]">
            — 02 / Work
          </p>
          <h2 className="mb-3 text-3xl font-bold text-[#F5F2EB] sm:text-4xl">
            Selected Projects
          </h2>
          <p className="mb-10 max-w-2xl text-sm text-[#A8A29E] sm:text-base">
            Production-style systems with real architecture—transactional
            ledgers, authenticated full-stack apps, and hackathon prototypes.
          </p>

          <div className="space-y-6">
            {featuredProject && <ProjectCard project={featuredProject} />}

            <div className="grid gap-6 lg:grid-cols-2">
              {secondaryProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* 03 / EXPERIENCE & LEADERSHIP */}
        <section
          id="experience"
          className="scroll-mt-24 border-t border-[#F5F2EB]/[0.08] py-20"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#D99B52]">
            — 03 / Experience
          </p>
          <h2 className="mb-3 text-3xl font-bold text-[#F5F2EB] sm:text-4xl">
            Leadership &amp; Roles
          </h2>
          <p className="mb-10 max-w-2xl text-sm text-[#A8A29E] sm:text-base">
            Technical community leadership, startup product strategy, and civic
            data governance.
          </p>

          <div className="space-y-4">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.role}-${item.org}`}
                className="rounded-2xl border border-[#F5F2EB]/[0.08] bg-[#1C1917] p-6 transition hover:border-[#F5F2EB]/15"
              >
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[#F5F2EB]">
                      {item.role}
                    </h3>
                    <p className="text-sm text-[#A8A29E]">
                      {item.org} · {item.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#A8A29E]">
                      {item.period}
                    </span>
                    <span className="rounded-md border border-[#D99B52]/30 bg-[#D99B52]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#D99B52]">
                      {item.badge}
                    </span>
                  </div>
                </div>
                <ul className="space-y-2 text-sm leading-relaxed text-[#A8A29E]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B52]/80" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 04 / EDUCATION & HONORS */}
        <section
          id="education"
          className="scroll-mt-24 border-t border-[#F5F2EB]/[0.08] py-20"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#D99B52]">
            — 04 / Education
          </p>
          <h2 className="mb-10 text-3xl font-bold text-[#F5F2EB] sm:text-4xl">
            Education &amp; Honors
          </h2>

          <div className="rounded-2xl border border-[#F5F2EB]/[0.08] bg-[#1C1917] p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#F5F2EB]/[0.08] pb-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D99B52]/25 bg-[#D99B52]/10 text-[#D99B52]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#F5F2EB]">
                    {EDUCATION.school}
                  </h3>
                  <p className="text-sm text-[#F5F2EB]/90">
                    {EDUCATION.degree}
                  </p>
                  <p className="mt-1 text-xs text-[#A8A29E]">
                    {EDUCATION.focus}
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono text-sm font-semibold text-[#D99B52]">
                  {EDUCATION.cgpa}
                </p>
                <p className="font-mono text-xs text-[#A8A29E]">
                  {EDUCATION.period}
                </p>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[#A8A29E]">
                  Core Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-[#F5F2EB]/[0.08] bg-[#141210] px-2.5 py-1 font-mono text-xs text-[#A8A29E]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A8A29E]">
                  <Award className="h-3.5 w-3.5 text-[#D99B52]" />
                  Honors &amp; Recognition
                </p>
                <ul className="space-y-2 text-sm text-[#A8A29E]">
                  {EDUCATION.honors.map((honor) => (
                    <li key={honor} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B52]" />
                      <span>{honor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 05 / CONTACT */}
        <section
          id="contact"
          className="scroll-mt-24 border-t border-[#F5F2EB]/[0.08] py-20"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#D99B52]">
            — 05 / Contact
          </p>
          <h2 className="mb-8 text-4xl font-bold text-[#F5F2EB] sm:text-5xl">
            Get in{" "}
            <span className="font-serif italic font-normal text-[#D99B52]">
              touch
            </span>
            .
          </h2>

          <div className="rounded-2xl border border-[#F5F2EB]/[0.08] bg-[#1C1917] p-6 sm:p-8">
            <div className="flex flex-wrap gap-3">
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D99B52] px-4 py-2.5 text-sm font-semibold text-[#141210] transition hover:bg-[#e3a862]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied! ({PROFILE.email})
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Email
                  </>
                )}
              </button>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F5F2EB]/15 bg-[#141210] px-4 py-2.5 text-sm font-medium text-[#F5F2EB] transition hover:border-[#F5F2EB]/30"
              >
                LinkedIn <ArrowUpRight className="h-4 w-4 text-[#A8A29E]" />
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F5F2EB]/15 bg-[#141210] px-4 py-2.5 text-sm font-medium text-[#F5F2EB] transition hover:border-[#F5F2EB]/30"
              >
                GitHub <ArrowUpRight className="h-4 w-4 text-[#A8A29E]" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F5F2EB]/15 bg-[#141210] px-4 py-2.5 text-sm font-medium text-[#F5F2EB] transition hover:border-[#F5F2EB]/30"
              >
                Resume <ArrowUpRight className="h-4 w-4 text-[#A8A29E]" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#F5F2EB]/[0.08] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 font-mono text-xs text-[#A8A29E]">
          <p>© 2026 {PROFILE.name}</p>
          <p>Built with Next.js · TypeScript · Tailwind</p>
        </div>
      </footer>
    </div>
  );
}
