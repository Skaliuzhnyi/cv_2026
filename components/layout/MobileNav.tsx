"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/navigation";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";

export default function MobileNav() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Top bar */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 h-[56px] bg-[var(--bg-surface)]/95 backdrop-blur border-b border-[var(--bg-border)] flex items-center justify-between px-4">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)]" />

        <div>
          <p className="font-display text-[var(--text-primary)] text-sm font-bold">
            {personal.shortName}
          </p>
          <p className="font-mono text-[var(--accent)] text-[9px] tracking-widest uppercase">
            {personal.role}
          </p>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          aria-label="Toggle menu"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {isMenuOpen ? (
              <>
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </>
            ) : (
              <>
                <path d="M3 12h18" />
                <path d="M3 6h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </header>

      {/* Dropdown menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed top-[56px] inset-x-0 z-40 bg-[var(--bg-surface)] border-b border-[var(--bg-border)] py-2 px-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left",
                      isActive
                        ? "text-[var(--accent)] font-medium"
                        : "text-[var(--text-secondary)]"
                    )}
                  >
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full flex-shrink-0",
                        isActive ? "bg-[var(--accent)]" : "bg-[var(--bg-border)]"
                      )}
                    />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}
