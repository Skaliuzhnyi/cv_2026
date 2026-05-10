# Portfolio — Andrii Skaliuzhnyi

> **Fullstack Developer** · React · Next.js · TypeScript · Node.js  
> Built to signal engineering quality, not just design taste.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Fonts | Geist Sans / Geist Mono / Syne (via `next/font`) |
| Deploy | Vercel |

---

## Getting started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Open http://localhost:3000
```

---

## Project structure

```
portfolio/
├── app/
│   ├── layout.tsx        # Root layout: fonts, SEO metadata
│   ├── page.tsx          # Page composition (Sidebar + all sections)
│   └── globals.css       # Design tokens, base styles, animations
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx   # Desktop sidebar with active-section tracking
│   │   └── MobileNav.tsx # Mobile top bar + hamburger menu
│   ├── sections/
│   │   ├── Hero.tsx      # Hero with typing animation
│   │   ├── About.tsx     # Bio + highlights card
│   │   ├── Skills.tsx    # Skills grouped by category
│   │   ├── Projects.tsx  # Filterable project grid
│   │   └── Contact.tsx   # Contact links + CTA
│   └── ui/
│       ├── ProjectCard.tsx   # Single project card
│       └── SectionHeader.tsx # Reusable section heading
│
├── data/
│   ├── projects.ts   # ← ADD PROJECTS HERE
│   ├── skills.ts     # Skill groups & levels
│   ├── personal.ts   # Name, bio, contact links, SEO info
│   └── navigation.ts # Sidebar nav items
│
├── lib/
│   └── utils.ts      # cn(), sortProjects(), filterByStack(), collectTags()
│
└── public/           # Static assets (avatar, favicon, og-image)
```

---

## Adding a new project

Open `data/projects.ts` and add an object to the array:

```ts
{
  id: "my-new-app",                    // unique slug
  title: "My New App",
  description: "What it does and why it matters.",
  stack: ["React", "Node.js", "PostgreSQL"],
  github: "https://github.com/you/my-new-app",
  demo: "https://my-new-app.vercel.app",  // optional
  featured: false,                         // true → shows at top + badge
  date: "2025-06-01",                      // ISO, used for sorting
}
```

That's it. The Projects section auto-renders from the array.  
Featured projects always appear first, then sorted newest → oldest.

---

## Customising personal info

Edit `data/personal.ts`:

- `name`, `role`, `tagline` — used in hero + SEO
- `bio` — array of paragraphs in the About section
- `contact.email`, `contact.github`, `contact.linkedin`
- `siteUrl` — update **after** you get your Vercel domain
- `seoDescription` — used in `<meta>` and Open Graph

---

## Customising skills

Edit `data/skills.ts`. Each group has a `category`, an `icon` (monospace char), and a `skills` array where each skill has a `level` of `"primary"` or `"secondary"`.

---

## Deploying to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your repo — Vercel auto-detects Next.js
4. Click **Deploy**

After deploy, update `siteUrl` in `data/personal.ts` and redeploy.

---

## Design system

CSS custom properties are defined in `globals.css`:

| Variable | Use |
|---|---|
| `--bg-base` | Page background |
| `--bg-surface` | Cards, sidebar |
| `--bg-elevated` | Hovered cards |
| `--bg-border` | Borders, dividers |
| `--accent` | Green highlight colour |
| `--text-primary` | Headings |
| `--text-secondary` | Body text |
| `--text-muted` | Labels, meta |

To change the accent colour, update `--accent` + `--accent-dim` + the rgba values in `--accent-muted` / `--accent-glow`.

---

## License

MIT — do whatever you want with this.
