import { skillGroups } from "@/data/skills";
import SectionHeader from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 lg:py-28 px-6 lg:px-12 border-t border-[var(--bg-border)] bg-[var(--bg-surface)]/40"
    >
      <div className="section-container">
        <SectionHeader
          index="02 / Skills"
          title="What I work with"
          subtitle="Technologies I use regularly — across the full stack."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-[var(--bg-border)] bg-[var(--bg-surface)] p-5 flex flex-col gap-4 hover:border-[rgba(79,255,176,0.2)] transition-colors"
            >
              {/* Category header */}
              <div className="flex items-center gap-2.5">
                <span className="text-[var(--accent)] font-mono text-base">
                  {group.icon}
                </span>
                <h3 className="font-display font-bold text-[var(--text-primary)] text-sm tracking-wide">
                  {group.category}
                </h3>
              </div>

              {/* Skills list */}
              <ul className="space-y-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between"
                  >
                    <span
                      className={cn(
                        "text-sm",
                        skill.level === "primary"
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)]"
                      )}
                    >
                      {skill.name}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10px] tracking-widest uppercase",
                        skill.level === "primary"
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-muted)]"
                      )}
                    >
                      {skill.level === "primary" ? "●●●" : "●●○"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-6 flex items-center gap-5 text-xs font-mono text-[var(--text-muted)]">
          <span className="flex items-center gap-1.5">
            <span className="text-[var(--accent)]">●●●</span> Confident
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-[var(--text-muted)]">●●○</span> Familiar
          </span>
        </div>
      </div>
    </section>
  );
}
