export type NavItem = {
  id: string;
  label: string;
  shortLabel?: string;
};

export const navItems: NavItem[] = [
  { id: "hero", label: "Home", shortLabel: "~" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
