import { personal } from "@/data/personal";
import SectionHeader from "@/components/ui/SectionHeader";

const highlights = [
  { icon: "◈", label: "Location", value: "Bad Camberg, Germany" },
  { icon: "◎", label: "Languages", value: "UA (native) · EN (Intermediate) · DE (B1)" },
  { icon: "◉", label: "Degree", value: "Master of Economics" },
  { icon: "●", label: "Experience", value: "3+ years · 20+ projects" },
  { icon: "○", label: "Status", value: "Open to opportunities" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 px-6 lg:px-12 border-t border-[var(--bg-border)]"
    >
      <div className="section-container">
        <SectionHeader
          index="01 / About"
          title="Who I am"
          subtitle="A quick look at where I'm at and what I care about."
        />

        <div className="grid lg:grid-cols-[1fr_280px] gap-10 lg:gap-16">
          {/* Bio */}
          <div className="space-y-4">
            {personal.bio.map((paragraph, i) => (
              <p
                key={i}
                className="text-[var(--text-secondary)] leading-relaxed text-[0.95rem]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Stats card */}
          <div className="space-y-3">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 p-4 rounded-lg bg-[var(--bg-surface)] border border-[var(--bg-border)]"
              >
                <span className="text-[var(--accent)] font-mono text-base mt-0.5 w-4 flex-shrink-0">
                  {item.icon}
                </span>
                <div>
                  <p className="font-mono text-[10px] text-[var(--text-muted)] tracking-widest uppercase mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-[var(--text-primary)] text-sm font-medium">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
