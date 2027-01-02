# kronjuvel1.github.io

Portfolio site for Roberto Santos — an IT professional working across the stack: production systems on IBM Power, cloud and DevOps, and web and e-commerce development.

**Live:** https://kronjuvel1.github.io

Built with Astro and Tailwind CSS v4, set in Geist and Geist Mono; deployed to GitHub Pages by GitHub Actions on every push to `main`.

All motion is skipped for visitors who ask for reduced motion: every element renders in its final state.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Adding a project

Each project is one Markdown file in `src/content/projects/`. Screenshots live in `public/media/`; next to each one, add `-640.webp`, `-960.webp`, and `-1280.webp` versions (the site uses those). Copy an existing file, rename it, and edit the frontmatter. The body text becomes the description.

```md
---
title: My New Platform
date: 2027-03-01
main: true                         # makes it a main project
tagline: One sentence under the section heading.
headline: Optional bold line above the description
repo: https://github.com/kronjuvel1/my-new-platform
live: https://example.com          # optional
showcase: https://example.vercel.app  # optional interactive walkthrough ("See how it works")
video: /media/project-demo.mp4     # optional demo video (with poster)
captions: /media/project-demo.vtt  # captions for the video (WebVTT); needed if it has speech
poster: /media/project-poster.jpg
image: /media/project.png          # optional screenshot, shown when there's no video
imageDark: /media/project-dark.png # optional dark-theme screenshot, shown in dark mode
imageFit: contain                  # optional: show a logo centered instead of a cropped screenshot
summary: One sentence for the featured card (defaults to the tagline)
highlights:                        # optional: up to three short facts on the featured card
  - Read-only by design
detail: /projects/my-new-platform/ # optional: its own page, linked as "Read the case study"
imageAlt: What the screenshot shows # optional alt text for the image
gallery:                           # optional: pictures for the case study page
  - src: /media/project-1.jpg
    alt: What the picture shows
    caption: A short caption
stack: [Go, Kubernetes, Argo CD]
decisions:                         # optional
  - title: Why it's built this way
    body: One or two sentences.
---

What it does, in a short paragraph.
```

Projects are listed by `order`: 1 is the featured project on the homepage, 2 gets a wide row of its own, and the rest go in the "More work" strip. `kind` is the short label ("Personal project"), `category` is the area it shows ("Infrastructure automation · DevOps"), `short` is the one line on its card, and `highlights` are up to three key points. A project with `detail: /projects/<slug>/` gets a case study page built from its Markdown file (`src/pages/projects/[slug].astro`); Lookout for i has its own hand-written page.

## Where things live

- `src/content/projects/`: one Markdown file per project
- `src/pages/index.astro`: the homepage, with experience, capabilities, and leadership as plain data at the top of the file. Hero → Selected work (Lookout for i, then the second project in a wide row, then the others: three columns on wide screens, a swipeable strip with arrows below 1024px) → Capabilities → Experience → Education → Contact
- `src/pages/projects/lookout.astro`: the Lookout for i case study. Its claims come from the project repository's README and ADRs (the repo is still `kronjuvel1/lookout`); screenshots are in `public/media/lookout/`. The old `/projects/eye-for-i/` address redirects here (`astro.config.mjs`)
- `src/pages/projects/[slug].astro`: case studies for the other projects, from their Markdown files
- `src/components/case/`: the shared case study header, numbered section and "next case study" link
- `src/layouts/Base.astro`: the shared head, sticky header (the name slides in once the headline has scrolled away), footer, back-to-top button, image viewer and Ctrl K menu (opened by the "Jump to" button in the bar on wide screens); links and contact details are in `src/lib/site.ts`
- `src/components/Shot.astro`: one screenshot: responsive WebP, an optional dark-theme version, lazy loading, and a button that opens the image viewer
- `src/components/Lightbox.astro`: the image viewer. Any element with `data-zoom-src` opens it; images with the same `data-zoom-group` can be paged with ← → or the arrow buttons; Esc, the × button, or a click outside closes it
- `src/pages/sitemap.xml.ts`, `public/robots.txt`: the sitemap (every page) and robots file
- `public/og.png`: the link preview image (1200 × 630)
- `src/styles/global.css`: colours for both themes (each written once as `light-dark(light, dark)`), type and the shared components (buttons, links, frames, facts)
- `src/scripts/smooth-scroll.ts`: native smooth scrolling, the header behaviour and the active section link
- `src/scripts/motion.ts`: a short fade-up for every `data-fade` block as it scrolls in (IntersectionObserver plus a CSS transition)
- `src/components/ThemeToggle.astro`: the light/dark switch. The page follows the device setting until a visitor picks one
- `src/lib/availability.ts`, `src/components/Scheduler.astro`, `src/scripts/schedule.ts`: the "Book a call" section. There's no backend: visitors send the invite from Google Calendar, their email, or a downloaded .ics file
- `src/scripts/mail.ts`: email links for Gmail, Outlook and the device's mail app
- `public/media/roberto-santos.jpg`: the portrait in the hero
- `public/Roberto-Santos-Resume.pdf`: the résumé behind the download links; replace the file to update it
- `.github/workflows/deploy.yml`: builds and publishes on every push to `main`
