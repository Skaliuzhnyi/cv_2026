import { personal } from "@/data/personal";
import SectionHeader from "@/components/ui/SectionHeader";

const contactLinks = [
  {
    label: "GitHub",
    description: "github.com/skaliuzhnyi",
    href: personal.contact.github,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    external: true,
  },
  {
    label: "LinkedIn",
    description: "linkedin.com/in/serhiiKaliuzhnyi",
    href: personal.contact.linkedin,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    external: true,
  },
  {
    label: "Email",
    description: personal.contact.email,
    href: `mailto:${personal.contact.email}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    external: false,
  },
  {
    label: "Phone",
    description: personal.contact.phone,
    href: `tel:${personal.contact.phone}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.86-.86a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16z" />
      </svg>
    ),
    external: false,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 lg:py-28 px-6 lg:px-12 border-t border-[var(--bg-border)] bg-[var(--bg-surface)]/40"
    >
      <div className="section-container">
        <SectionHeader
          index="04 / Contact"
          title="Let's talk"
          subtitle="I'm open to fullstack roles in Germany. Reach out and let's see if there's a fit."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="
                group card p-5 flex items-start gap-4
                hover:border-[rgba(79,255,176,0.3)]
                transition-all duration-200
              "
            >
              <span className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors mt-0.5 flex-shrink-0">
                {link.icon}
              </span>
              <div>
                <p className="font-display font-bold text-[var(--text-primary)] text-sm group-hover:text-[var(--accent)] transition-colors">
                  {link.label}
                </p>
                <p className="text-[var(--text-muted)] text-xs mt-0.5 font-mono">
                  {link.description}
                </p>
              </div>

              <svg
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-[var(--accent)] flex-shrink-0"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          ))}
        </div>

        {/* Accent CTA */}
        <div className="rounded-xl border border-[var(--bg-border)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold text-[var(--text-primary)] text-lg">
              Ready to build something great?
            </p>
            <p className="text-[var(--text-secondary)] text-sm mt-1">
              Currently based in {personal.location} · Available for fullstack roles
            </p>
          </div>
          <a
            href={`mailto:${personal.contact.email}`}
            className="btn-accent whitespace-nowrap flex-shrink-0"
          >
            Send an email
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
