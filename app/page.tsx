import Sidebar from "@/components/layout/Sidebar";
import MobileNav from "@/components/layout/MobileNav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex min-h-screen">
      {/* ── Sidebar (desktop) ── */}
      <Sidebar />

      {/* ── Mobile nav ── */}
      <MobileNav />

      {/* ── Main content ── */}
      <main
        className="
          flex-1 flex flex-col
          lg:ml-[var(--sidebar-width)]
          pt-[56px] lg:pt-0
        "
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />

        {/* Footer */}
        <footer className="border-t border-[var(--bg-border)] py-6 px-6 lg:px-12">
          <p className="text-[var(--text-muted)] text-xs font-mono text-center">
            Built with Next.js · TypeScript · Tailwind CSS · Deployed on Vercel
          </p>
        </footer>
      </main>
    </div>
  );
}
