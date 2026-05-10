export const personal = {
  name: "Serhii Kaliuzhnyi",
  shortName: "S.Kaliuzhnyi",
  role: "Fullstack Developer",
  tagline: "Building modern web applications end-to-end",
  location: "Bad Camberg, Germany",
  available: true,

  /** Used in the Hero typing animation */
  stack: ["React", "Next.js", "TypeScript", "Node.js", "JavaScript", "Tailwind CSS"],

  bio: [
    "I'm a Fullstack Developer based in Bad Camberg, Germany, with 3+ years of hands-on experience building responsive websites, landing pages, and web applications for real clients.",
    "I work across the full stack — from pixel-perfect responsive UIs to REST APIs and CMS integrations. My frontend foundation is strong: HTML5, CSS3/SCSS, JavaScript ES6+, React, and Next.js. On the backend side I work with Node.js, Express, and have solid experience with Git-based workflows, Vite, and Webpack.",
    "I've delivered 20+ commercial projects for clients in Germany and Ukraine — from corporate websites to e-commerce shops. I care about clean code, cross-browser compatibility, performance, and UI/UX quality.",
    "Currently expanding my fullstack expertise with TypeScript, Next.js App Router, and modern backend development — actively looking for opportunities to contribute to ambitious teams in Germany.",
  ],

  contact: {
    email: "flskaliuzhnyi@gmail.com",
    github: "https://github.com/skaliuzhnyi",
    linkedin: "https://www.linkedin.com/in/serhiiKaliuzhnyi",
    phone: "+49 176 80698440",
  },

  /** Used in SEO metadata */
  siteUrl: "https://your-domain.vercel.app", // ← replace after deploy
  seoDescription:
    "Serhii Kaliuzhnyi — Fullstack Developer based in Bad Camberg, Germany. Building modern web applications with React, Next.js, TypeScript, and Node.js. 3+ years, 20+ projects.",
} as const;
