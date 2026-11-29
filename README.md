# kronjuvel1.github.io

Portfolio site for Roberto Santos. Built with Astro, Tailwind CSS v4, GSAP and a hand-written WebGL shader, deployed to GitHub Pages by GitHub Actions.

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
stack: [Go, Kubernetes, Argo CD]
decisions:                         # optional
  - title: Why it's built this way
    body: One or two sentences.
---

What it does, in a short paragraph.
```

The newest project with `main: true` (by `date`) drives the hero button and the featured section. Every other project, including older main projects, is listed under "Other projects". A new project without `main: true` never takes over the button.

## Where things live

- `src/content/projects/`: one Markdown file per project
- `src/pages/index.astro`: the rest of the page content (career stages, skills, community) as plain data at the top of the file
- `src/scripts/lanes.ts`: the WebGL hero background
- `src/scripts/motion.ts`: hero entrance and the scroll-driven career pipeline
- `src/components/CommandPalette.astro`: the Ctrl/⌘ K jump menu
- `src/lib/themes.ts`: the color palettes in the header's Palette menu. The first one (System) is the default: clean black and white that follows the visitor's light or dark setting
- `src/lib/availability.ts`: when people can book a call, meeting types, and an optional Cal.com/Calendly link
- `src/components/Scheduler.astro`, `src/scripts/schedule.ts`: the "Book a call" section. There's no backend: visitors send the invite from Google Calendar, their email, or a downloaded .ics file
- `src/scripts/mail.ts`: email links for Gmail, Outlook and the device's mail app (a bare `mailto:` does nothing on computers with no mail app set up)
- `public/media/roberto-santos.jpg`: the portrait in the hero and the booking section
- `.github/workflows/deploy.yml`: builds and publishes on every push to `main`
