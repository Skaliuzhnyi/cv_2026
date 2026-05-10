import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Sort projects: featured first, then by date descending */
export function sortProjects<T extends { featured: boolean; date: string }>(
  projects: T[]
): T[] {
  return [...projects].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

/** Filter projects by a stack tag (case-insensitive) */
export function filterByStack<T extends { stack: string[] }>(
  projects: T[],
  tag: string
): T[] {
  if (!tag) return projects;
  const lower = tag.toLowerCase();
  return projects.filter((p) =>
    p.stack.some((s) => s.toLowerCase().includes(lower))
  );
}

/** Collect all unique stack tags from projects list */
export function collectTags<T extends { stack: string[] }>(
  projects: T[]
): string[] {
  const set = new Set<string>();
  projects.forEach((p) => p.stack.forEach((s) => set.add(s)));
  return Array.from(set).sort();
}
