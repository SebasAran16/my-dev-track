# sebastianarango.com

Personal portfolio built with Next.js (Pages Router), Sass modules and
next-i18next. Available in English (`/`) and Spanish (`/es`).

## Scripts

Requires Node 20.9 or newer.

| Command       | What it does                           |
| ------------- | -------------------------------------- |
| `yarn dev`    | Development server on `localhost:3000` |
| `yarn build`  | Production build                       |
| `yarn start`  | Serves the production build            |
| `yarn lint`   | ESLint                                 |
| `yarn format` | Prettier                               |

## Layout

```
src/
  components/
    layout/     header, mobile menu, footer, contact form
    sections/   one component per home page section
    ui/         shared building blocks (Section, Reveal, ExternalLink…)
    cv/         printable CV
  config/       site constants and section order
  data/         jobs, projects, courses, certifications, tools
  hooks/        browser state (media queries, parallax, header scroll…)
  lib/          pure helpers (dates, lookups, anchors)
  pages/        routes
  providers/    smooth scrolling
  styles/       global styles and Sass mixins
public/locales/ all visible copy, per language
```

Each component keeps its stylesheet next to it.

## Editing content

- **Job:** add an entry to `src/data/experiences.js`, then its copy under
  `experience.<key>` in both `common.json` files.
- **Project:** add it to `src/data/projects.js`, then
  `portfolio.projectsMade.<key>` in both languages.
- **Course:** add it to `src/data/courses.js`, then
  `portfolio.courses.<key>` in both languages.
- **Certification:** add it to `src/data/certifications.json` and put the PDF in
  `public/certificates/`.
- **CV:** `src/data/cv.js`. The `/cv` page only exists in development
  (`yarn dev`), where "Download as PDF" uses the browser's print dialog.
