export type Skill = {
  name: string;
  level: "primary" | "secondary"; // primary = confident, secondary = familiar
};

export type SkillGroup = {
  category: string;
  icon: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    icon: "◈",
    skills: [
      { name: "HTML5 / CSS3", level: "primary" },
      { name: "JavaScript ES6+", level: "primary" },
      { name: "React", level: "primary" },
      { name: "Next.js", level: "primary" },
      { name: "TypeScript", level: "primary" },
      { name: "Tailwind CSS / SCSS", level: "primary" },
    ],
  },
  {
    category: "Backend & CMS",
    icon: "◎",
    skills: [
      { name: "Node.js", level: "primary" },
      { name: "Express", level: "secondary" },
      { name: "REST API", level: "primary" },
      { name: "WordPress / CMS", level: "primary" },
      { name: "WooCommerce", level: "secondary" },
    ],
  },
  {
    category: "Tools & Workflow",
    icon: "◉",
    skills: [
      { name: "Git / GitHub", level: "primary" },
      { name: "Vite / Webpack", level: "primary" },
      { name: "Figma", level: "primary" },
      { name: "Vercel", level: "primary" },
      { name: "Photoshop", level: "secondary" },
      { name: "Responsive / Cross-browser", level: "primary" },
    ],
  },
];
