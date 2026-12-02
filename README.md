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
button: See the new platform       # optional; defaults to "See the <title> project"
tagline: One sentence under the section heading.
headline: Optional bold line above the description
repo: https://github.com/kronjuvel1/my-new-platform
live: https://example.com          # optional
showcase: https://example.vercel.app  # optional interactive walkthrough ("See how it works")
video: /media/project-demo.mp4     # optional demo video (with poster)
poster: /media/project-poster.jpg
image: /media/project.png          # optional screenshot, shown when there's no video
imageAlt: What the screenshot shows # optional alt text for the image
stack: [Go, Kubernetes, Argo CD]
decisions:                         # optional
  - title: Why it's built this way
    body: One or two sentences.
---

What it does, in a short paragraph.
```

The newest project with `main: true` (by `date`) drives the hero button and the featured section. Every other project, including older main projects, is listed under "Other projects". A new project without `main: true` never takes over the button.

In the featured section a project shows its `video` if it has one, otherwise its `image`. Under "More work" each project card shows its `image` (or video `poster`) at the top. Media is optional — a featured project renders cleanly from its headline, links, stack and decisions alone.

## Where things live

- `src/content/projects/`: one Markdown file per project
- `src/pages/index.astro`: the rest of the page content (the hero stack layers, the four disciplines, career stages, skills, community) as plain data at the top of the file. The page runs Hero → Work → What I do → Path → Contact. Each skill area belongs to one discipline (its `areas` list) and is shown on that discipline's card; the build fails if an area is left out
- Long content is folded with `<details>`: other projects' write-ups and stacks, the featured project's design decisions after the first three, and the call scheduler (it opens itself from any "Book a call" link)
- `src/scripts/smooth-scroll.ts`: Lenis smooth scrolling, synced with GSAP ScrollTrigger; in-page links, the tucking header and the scroll progress bar
- `src/scripts/motion.ts`: GSAP motion: hero entrance and parallax, heading line reveals (`data-split`), fade-ups (`data-fade`), staggered cards (`data-rise`), featured media reveal (`data-media`) and the scroll-driven career pipeline
- `src/components/react-bits/`: React Bits components (SplitText, DotGrid, ScrollVelocity, ScrollReveal, SpotlightCard), rendered as React islands; `src/components/islands/` holds small wrappers that tint them from the active palette
- `src/components/CommandPalette.astro`: the Ctrl/⌘ K jump menu
- `src/lib/themes.ts`: the color palettes in the header's Palette menu. The first one (System) is the default: clean black and white that follows the visitor's light or dark setting
- `src/lib/availability.ts`: when people can book a call, meeting types, and an optional Cal.com/Calendly link
- `src/components/Scheduler.astro`, `src/scripts/schedule.ts`: the "Book a call" section. There's no backend: visitors send the invite from Google Calendar, their email, or a downloaded .ics file
- `src/scripts/mail.ts`: email links for Gmail, Outlook and the device's mail app (a bare `mailto:` does nothing on computers with no mail app set up)
- `public/media/roberto-santos.jpg`: the portrait in the hero and the booking section
- `.github/workflows/deploy.yml`: builds and publishes on every push to `main`
