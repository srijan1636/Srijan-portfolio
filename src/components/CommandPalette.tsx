"use client";

import { useEffect, useState } from "react";
import {
  Search,
  X,
  ArrowUpRight,
  Copy,
  Check,
  FileText,
  BookOpen,
  Hash,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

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

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const navItems = [
    { label: "Jump to About & Tech Stack", href: "#about", icon: Hash },
    { label: "Jump to Selected Work", href: "#work", icon: Hash },
    { label: "Jump to Experience", href: "#experience", icon: Hash },
    { label: "Jump to Education & Honors", href: "#education", icon: Hash },
    { label: "Jump to Contact", href: "#contact", icon: Hash },
  ];

  const actionItems = [
    {
      label: copied ? "Email Copied!" : `Copy Email (${PROFILE.email})`,
      icon: copied ? Check : Copy,
      onClick: () => {
        navigator.clipboard.writeText(PROFILE.email);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          onClose();
        }, 900);
      },
    },
    {
      label: "Open Resume PDF",
      icon: FileText,
      href: PROFILE.resumeUrl,
      external: true,
    },
    {
      label: "Open GitHub",
      icon: GithubIcon,
      href: PROFILE.links.github,
      external: true,
    },
    {
      label: "Open LinkedIn",
      icon: LinkedinIcon,
      href: PROFILE.links.linkedin,
      external: true,
    },
    {
      label: "Open Substack Writing",
      icon: BookOpen,
      href: PROFILE.links.substack,
      external: true,
    },
  ];

  const q = query.toLowerCase().trim();
  const filteredNav = navItems.filter((item) =>
    item.label.toLowerCase().includes(q),
  );
  const filteredActions = actionItems.filter((item) =>
    item.label.toLowerCase().includes(q),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#F5F2EB]/10 bg-[#1C1917] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#F5F2EB]/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#A8A29E]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to a section..."
            className="w-full bg-transparent text-sm text-[#F5F2EB] placeholder-[#A8A29E]/70 outline-none"
          />
          <button
            onClick={onClose}
            className="rounded-md p-1 text-[#A8A29E] hover:bg-[#F5F2EB]/5 hover:text-[#F5F2EB]"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filteredNav.length > 0 && (
            <div className="mb-2">
              <p className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A8A29E]">
                Navigation
              </p>
              {filteredNav.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#F5F2EB] transition hover:bg-[#F5F2EB]/5"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[#D99B52]" />
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </div>
          )}

          {filteredActions.length > 0 && (
            <div>
              <p className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A8A29E]">
                Quick Actions
              </p>
              {filteredActions.map((item) => {
                const Icon = item.icon;
                if (item.onClick) {
                  return (
                    <button
                      key={item.label}
                      onClick={item.onClick}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-[#F5F2EB] transition hover:bg-[#F5F2EB]/5"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-[#D99B52]" />
                        {item.label}
                      </span>
                    </button>
                  );
                }
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={onClose}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#F5F2EB] transition hover:bg-[#F5F2EB]/5"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[#D99B52]" />
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A8A29E]" />
                  </a>
                );
              })}
            </div>
          )}

          {filteredNav.length === 0 && filteredActions.length === 0 && (
            <p className="px-3 py-6 text-center text-sm text-[#A8A29E]">
              No matching commands.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
