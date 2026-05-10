"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/navigation";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.id));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      className="
        hidden lg:flex flex-col
        fixed top-0 left-0 h-full z-40
        w-[var(--sidebar-width)]
        bg-[var(--bg-surface)]
        border-r border-[var(--bg-border)]
      "
    >
      {/* Top accent line */}
      <div className="h-[2px] w-full bg-[var(--accent)] accent-glow-line" />

      {/* Identity */}
      <div className="px-6 pt-8 pb-6 border-b border-[var(--bg-border)]">
        <button
          onClick={() => scrollTo("hero")}
          className="text-left group"
        >
          <p className="font-display text-[var(--text-primary)] text-sm font-bold tracking-wide leading-tight group-hover:text-[var(--accent)] transition-colors">
            {personal.name}
          </p>
          <p className="font-mono text-[var(--accent)] text-[10px] mt-1 tracking-widest uppercase">
            {personal.role}
          </p>
        </button>

        {/* Available indicator */}
        {personal.available && (
          <div className="mt-4 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-50" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
            </span>
            <span className="text-[10px] font-mono text-[var(--text-secondary)] tracking-wider">
              Open to work
            </span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 text-left",
                    isActive
                      ? "bg-[var(--accent-muted)] text-[var(--accent)] font-medium"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                  )}
                >
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full transition-all duration-150 flex-shrink-0",
                      isActive
                        ? "bg-[var(--accent)]"
                        : "bg-[var(--bg-border)]"
                    )}
                  />
                  <span className="font-display tracking-wide">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom: contact links */}
      <div className="px-6 pb-8 pt-4 border-t border-[var(--bg-border)]">
        <div className="flex flex-col gap-2">
          <a
            href={personal.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] hover:text-[var(--accent)] text-xs font-mono transition-colors flex items-center gap-2"
          >
            <GitHubIcon />
            <span>GitHub</span>
          </a>
          <a
            href={personal.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] hover:text-[var(--accent)] text-xs font-mono transition-colors flex items-center gap-2"
          >
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${personal.contact.email}`}
            className="text-[var(--text-muted)] hover:text-[var(--accent)] text-xs font-mono transition-colors flex items-center gap-2"
          >
            <MailIcon />
            <span>Email</span>
          </a>
        </div>

        <p className="mt-6 text-[9px] font-mono text-[var(--text-muted)] tracking-widest uppercase">
          {personal.location}
        </p>
      </div>
    </aside>
  );
}

/* ── Inline SVG icons (keeps bundle tiny) ── */
function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
