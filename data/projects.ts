export type Project = {
  id: string;
  title: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
  featured: boolean;
  /** ISO date string, used for sorting */
  date: string;
};

/**
 * ─────────────────────────────────────────────────────────────
 *  ADD YOUR PROJECTS HERE
 *  New objects are automatically picked up by the Projects section.
 *  Set featured: true to highlight a project at the top.
 * ─────────────────────────────────────────────────────────────
 */
export const projects: Project[] = [
  {
    id: "lern-zentrum",
    title: "Lern Zentrum",
    description:
      "Educational platform website for a German learning centre. Modern responsive layout deployed on Vercel.",
    stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    github: "https://github.com/skaliuzhnyi",
    demo: "https://lern-zentrum.vercel.app/",
    featured: true,
    date: "2025-01-01",
  },
  {
    id: "businessforce",
    title: "Businessforce",
    description:
      "Corporate website for a business consulting company. Clean, professional multi-section landing page.",
    stack: ["HTML5", "CSS3", "JavaScript", "WordPress"],
    github: "https://github.com/skaliuzhnyi",
    demo: "https://businessforce.eu",
    featured: true,
    date: "2024-10-01",
  },
  {
    id: "em-umzuege",
    title: "Em-Umzüge",
    description:
      "Website for a German moving company. Responsive landing page with service sections and contact form.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/skaliuzhnyi/em_umzuege",
    demo: "https://skaliuzhnyi.github.io/em_umzuege/",
    featured: true,
    date: "2024-08-01",
  },
  {
    id: "food-store",
    title: "Food Store",
    description:
      "E-commerce landing page for a food store. Responsive design with product sections and modern UI.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/skaliuzhnyi/food__store",
    demo: "https://skaliuzhnyi.github.io/food__store/",
    featured: false,
    date: "2024-06-01",
  },
  {
    id: "fivevictoriastreet",
    title: "Five Victoria Street",
    description:
      "Real estate landing page. Clean layout with property details, gallery, and contact sections.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/skaliuzhnyi",
    demo: "https://skaliuzhnyi.github.io/cv/portfolio-details-fivevictoriastreet.html",
    featured: false,
    date: "2024-04-01",
  },
  {
    id: "disystems",
    title: "Disystems",
    description:
      "Corporate website for a tech service company. WordPress-based with custom design and CMS integration.",
    stack: ["WordPress", "HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/skaliuzhnyi",
    demo: "https://skaliuzhnyi.github.io/cv/portfolio-details-disystems.html",
    featured: false,
    date: "2024-02-01",
  },
  {
    id: "ancora-shop",
    title: "Ancora Shop",
    description:
      "WooCommerce online store built on WordPress. Product catalogue, cart, and checkout flow.",
    stack: ["WordPress", "WooCommerce", "CSS3"],
    github: "https://github.com/skaliuzhnyi",
    demo: "https://skaliuzhnyi.github.io/cv/portfolio-details-ancora-shop.html",
    featured: false,
    date: "2023-11-01",
  },
  {
    id: "cyfra",
    title: "Cyfra Service Centre",
    description:
      "Website for an electronics repair service. WordPress with custom theme and service pages.",
    stack: ["WordPress", "HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/skaliuzhnyi",
    demo: "https://skaliuzhnyi.github.io/cv/portfolio-details-cyfra.html",
    featured: false,
    date: "2023-09-01",
  },
  {
    id: "osafilm",
    title: "OsaFilm",
    description:
      "Landing page for a film production studio. Cinematic design with video sections and portfolio gallery.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/skaliuzhnyi",
    demo: "https://skaliuzhnyi.github.io/cv/portfolio-details-osafilm.html",
    featured: false,
    date: "2023-07-01",
  },
  {
    id: "volunteer",
    title: "Volunteer Project",
    description:
      "Charity website for a volunteer organisation. Responsive layout with donation and event sections.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/skaliuzhnyi",
    demo: "https://skaliuzhnyi.github.io/cv/portfolio-details-volunteer.html",
    featured: false,
    date: "2023-05-01",
  },
  // ─── Add your next project below this line ──────────────────
  // {
  //   id: "my-app",
  //   title: "My App",
  //   description: "Short description of what the app does.",
  //   stack: ["React", "Node.js", "PostgreSQL"],
  //   github: "https://github.com/skaliuzhnyi/my-app",
  //   demo: "https://my-app.vercel.app",
  //   featured: false,
  //   date: "2025-06-01",
  // },
];

