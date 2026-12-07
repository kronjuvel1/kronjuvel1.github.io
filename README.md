# kronjuvel1.github.io

Portfolio site for Roberto Santos — an IT professional working across the stack: production systems on IBM Power, cloud and DevOps, and web and e-commerce development.

**Live:** https://kronjuvel1.github.io

Built with Astro, Tailwind CSS v4, GSAP, Lenis and React Bits; deployed to GitHub Pages by GitHub Actions on every push to `main`.

All motion is skipped for visitors who ask for reduced motion: Lenis stays off and every element renders in its final state.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Adding a project

Each project is one Markdown file in `src/content/projects/`. Copy an existing file, rename it, and edit the frontmatter. The body text becomes the description.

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
poster: /media/project-poster.jpg
image: /media/project.png          # optional screenshot, shown when there's no video
imageDark: /media/project-dark.png # optional dark-theme screenshot, shown in dark mode
imageFit: contain                  # optional: show a logo centered instead of a cropped screenshot
summary: One sentence for the featured card (defaults to the tagline)
highlights:                        # optional: up to three short facts on the featured card
  - Read-only by design
detail: /projects/my-new-platform/ # optional: its own page, linked as "Read the case study"
imageAlt: What the screenshot shows # optional alt text for the image
stack: [Go, Kubernetes, Argo CD]
decisions:                         # optional
  - title: Why it's built this way
    body: One or two sentences.
---

What it does, in a short paragraph.
```

The newest project with `main: true` (by `date`) drives the featured section. Every other project, including older main projects, is listed under "Other projects". A new project without `main: true` never takes over the featured section.

In the featured section a project shows its `video` if it has one, otherwise its `image`. Under "More work" each project card shows its `image` (or video `poster`) at the top. Media is optional — a featured project renders cleanly from its headline, links, stack and decisions alone.

## Where things live

- `src/content/projects/`: one Markdown file per project
- `src/pages/index.astro`: the homepage, with experience, skills and leadership as plain data at the top of the file. Six sections: Hero → Experience → Projects → Skills → Education → Contact. The newest `main: true` project is the featured card; the rest share one card style (`src/components/ProjectCard.astro`)
- `src/pages/projects/eye-for-i.astro`: the Eye for i case study (overview, architecture, technology, decisions, challenges, deployment, screenshots, links). Its claims come from the project repository's README and ADRs (the repo is still `kronjuvel1/lookout`, the project's name before December 2026); screenshots and the logo are in `public/media/eye-for-i/`. The old `/projects/lookout/` address redirects here (`astro.config.mjs`)
- `src/layouts/Base.astro`: the shared head, header, footer and Ctrl K menu for every page; links and contact details are in `src/lib/site.ts`
- Long content is folded with `<details>`: other projects' write-ups and stacks, the featured project's design decisions after the first three, and the call scheduler (it opens itself from any "Book a call" link)
- `src/scripts/smooth-scroll.ts`: Lenis smooth scrolling, synced with GSAP ScrollTrigger; in-page links and the tucking header
- `src/scripts/motion.ts`: GSAP motion, one kind only: a short fade-up for the hero on load and for every `data-fade` block as it scrolls in (the name in the hero is animated by React Bits SplitText)
- `src/components/react-bits/`: the React Bits SplitText component that animates the hero name, rendered as a React island
- `src/components/CommandPalette.astro`: the Ctrl/⌘ K jump menu
- `src/components/ThemeToggle.astro`: the light/dark switch. The page follows the device setting until a visitor picks one; the colors for both themes are in `src/styles/global.css`
- `src/lib/availability.ts`: when people can book a call, meeting types, and an optional Cal.com/Calendly link
- `src/components/Scheduler.astro`, `src/scripts/schedule.ts`: the "Book a call" section. There's no backend: visitors send the invite from Google Calendar, their email, or a downloaded .ics file
- `src/scripts/mail.ts`: email links for Gmail, Outlook and the device's mail app (a bare `mailto:` does nothing on computers with no mail app set up)
- `public/media/roberto-santos.jpg`: the portrait in the hero
- `public/Roberto-Santos-Resume.pdf`: the résumé behind the hero and header download buttons; replace the file to update it
- `.github/workflows/deploy.yml`: builds and publishes on every push to `main`
