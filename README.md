# Rohit Kumar — Portfolio

A dark, lime-accented portfolio for Rohit Kumar, an aspiring full stack developer based in Patna, India. The site pairs an editorial type system with a lightweight interactive 3D centrepiece, honest project concept previews and resume-backed content.

## Highlights

- Near-black `#090B10` canvas with lime `#C5F36A`, warm off-white type, Manrope and DM Mono
- Interactive CSS 3D orb with orbital rings, satellites and pointer-driven rotation
- Scroll-aware navigation, a lime tech marquee and restrained reveal animations
- Sections for Hero, About, Skills, Selected Projects, Education & Certification, and Contact
- Skills and project content kept deliberately honest — MERN is presented as a learning track, not professional experience
- Project cards use labelled concept artwork, with clearly disabled “to be added” states instead of invented live or repository URLs
- Working `mailto:` and `tel:` contact links, copy-email interaction and a downloadable resume PDF
- Responsive from 320 px, semantic landmarks, a skip link, visible focus styles and a keyboard-trapped mobile menu
- `prefers-reduced-motion` support that keeps all content visible without animation
- SEO metadata and JSON-LD person schema in `index.html`

## Tech Stack

- React 18.3 + TypeScript 5.9
- Vite 8
- Tailwind CSS v4 via `@tailwindcss/vite`
- Framer Motion for entrance, hover and scroll-linked motion
- Lucide React for icons
- PDFKit + `tsx` for generating the resume PDF from the same content data

## Getting Started

Requirements: Node.js 20.19+ or 22.12+ (Node 22 LTS recommended).

```bash
npm install
npm run dev
```

Vite prints the local URL, usually `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

`npm run build` runs the TypeScript check, regenerates the resume PDF through the `prebuild` script and writes the production site to `dist/`.

Other useful scripts:

```bash
npm run typecheck   # TypeScript only, no build
npm run resume      # Regenerate public/Rohit-Kumar-Resume.pdf
```

## Editing Content

All portfolio copy and data live in [`src/data/portfolio.ts`](src/data/portfolio.ts), typed by [`src/data/types.ts`](src/data/types.ts) and checked with `satisfies PortfolioContent`. The file contains:

- `person` — name, role, location, email, phone, availability and resume path
- `nav` — About, Skills, Projects and Contact links
- `hero` — eyebrow, headline, CTAs and intro
- `marquee` — repeating technology strip
- `about` — paragraphs, profile metadata and the current learning note
- `skills` — the eight resume-backed skills and their categories
- `projects` — titles, descriptions, institution, tool and optional links
- `education` — degree, school results and the MERN certification
- `contact` — heading, description and availability

Vite reloads the page when the content module changes.

### Project links

Each project has `liveUrl` and `githubUrl` fields. Both are currently `null`, so the interface shows disabled “to be added” labels and explains that public links are not available yet. Set either field to a real URL to enable the corresponding link. Do not add placeholder URLs to these fields.

The artwork inside each project card is a custom CSS concept illustration, not a screenshot. The interface labels it “Concept preview” and includes a disclosure beneath the project grid.

### Resume PDF

The resume is generated from `portfolio.ts` and written to `public/Rohit-Kumar-Resume.pdf`:

```bash
npm run resume
```

The script lives at [`scripts/generate-resume.ts`](scripts/generate-resume.ts). Regenerate the PDF whenever education, skills, projects, certification or contact details change. The production build does this automatically.

## Accessibility and Motion

- A skip link jumps directly to `#main-content`.
- Sections use labelled headings; the primary navigation marks the active section with `aria-current="location"`.
- The mobile menu is a labelled modal dialog that locks background scrolling, traps Tab focus, closes on `Escape` and restores focus to the menu button.
- The email copy control updates a polite live region and changes its accessible label.
- Decorative grids, glows and project visuals are hidden from assistive technology.
- Reduced-motion preferences disable entrance animations, the marquee and the 3D object’s continuous animation while keeping every section readable.

## Deployment

### Vercel or Netlify

Import the repository and use:

- Build command: `npm run build`
- Output directory: `dist`

Both hosts detect Vite automatically. The resume PDF is part of `public/` and is copied into the build.

### GitHub Pages

If deploying under a repository subpath, set Vite’s `base` option in `vite.config.mjs` before building. A user or organisation page served from the domain root can use the default base.

## Project Structure

```text
public/
  favicon.svg
  Rohit-Kumar-Resume.pdf
scripts/
  generate-resume.ts
src/
  components/
    About.tsx
    Contact.tsx
    Container.tsx
    Education.tsx
    Footer.tsx
    Hero.tsx
    HeroOrb.tsx
    Icon.tsx
    Navbar.tsx
    Projects.tsx
    ProjectVisual.tsx
    Reveal.tsx
    ScrollProgress.tsx
    SectionHeading.tsx
    Skills.tsx
    TechMarquee.tsx
  data/
    portfolio.ts
    types.ts
  hooks/
    useActiveSection.ts
  lib/
    cn.ts
    motion.ts
  App.tsx
  index.css
  main.tsx
index.html
vite.config.mjs
```

## License

MIT
