"use client";

import { useEffect, useState } from "react";
import { personal } from "@/data/personal";

const TYPING_SPEED = 80;
const DELETE_SPEED = 40;
const PAUSE = 1600;

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [stackIndex, setStackIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = personal.stack[stackIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === current) {
      timeout = setTimeout(() => setIsDeleting(true), PAUSE);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setStackIndex((i) => (i + 1) % personal.stack.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText((prev) =>
            isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
          );
        },
        isDeleting ? DELETE_SPEED : TYPING_SPEED
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, stackIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center dot-grid hero-gradient overflow-hidden"
    >
      {/* Corner decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none opacity-20">
        <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="400" cy="0" r="200" stroke="rgba(79,255,176,0.3)" strokeWidth="1" />
          <circle cx="400" cy="0" r="320" stroke="rgba(79,255,176,0.15)" strokeWidth="1" />
        </svg>
      </div>

      <div className="section-container px-6 lg:px-12 py-20">
        {/* Status badge */}
        <div className="fade-up animate-delay-100 inline-flex items-center gap-2.5 mb-8 px-3.5 py-1.5 rounded-full border border-[var(--bg-border)] bg-[var(--bg-surface)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-50" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
          </span>
          <span className="font-mono text-xs text-[var(--text-secondary)] tracking-wide">
            Open to new opportunities · {personal.location}
          </span>
        </div>

        {/* Main heading */}
        <h1 className="fade-up animate-delay-200 font-display font-extrabold leading-[1.1] tracking-tight">
          <span className="block text-4xl sm:text-5xl md:text-6xl text-[var(--text-primary)]">
            {personal.name}
          </span>
          <span className="block text-4xl sm:text-5xl md:text-6xl mt-1">
            <span className="text-[var(--accent)]">{personal.role}</span>
          </span>
        </h1>

        {/* Typing animation */}
        <div className="fade-up animate-delay-300 mt-5 flex items-center gap-2">
          <span className="font-mono text-[var(--text-muted)] text-sm">
            $
          </span>
          <span className="font-mono text-sm text-[var(--text-secondary)]">
            tech=
          </span>
          <span className="font-mono text-sm text-[var(--accent)]">
            &quot;{displayText}&quot;
          </span>
          <span className="cursor" />
        </div>

        {/* Tagline */}
        <p className="fade-up animate-delay-400 mt-6 text-[var(--text-secondary)] text-lg max-w-xl leading-relaxed">
          {personal.tagline}.
          <br />
          <span className="text-[var(--text-muted)] text-base">
            React · Next.js · TypeScript · Node.js
          </span>
        </p>

        {/* CTA buttons */}
        <div className="fade-up animate-delay-500 mt-10 flex flex-wrap gap-3">
          <button
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-accent"
          >
            View Projects
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-ghost"
          >
            Get in touch
          </button>
        </div>

        {/* Scroll hint */}
        <div className="fade-up animate-delay-700 mt-16 flex items-center gap-2 text-[var(--text-muted)]">
          <div className="flex flex-col items-center gap-1 animate-bounce">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
          <span className="font-mono text-xs tracking-widest uppercase">scroll</span>
        </div>
      </div>
    </section>
  );
}
