# kronjuvel1.github.io

Portfolio site for Roberto Santos. Built with Astro, Tailwind CSS v4, GSAP and a hand-written WebGL shader, deployed to GitHub Pages by GitHub Actions.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

- `src/pages/index.astro`: all page content (career stages, skills, project details) as plain data at the top of the file
- `src/scripts/lanes.ts`: the WebGL hero background
- `src/scripts/motion.ts`: hero entrance and the scroll-driven career pipeline
- `src/components/CommandPalette.astro`: the Ctrl/⌘ K jump menu
- `.github/workflows/deploy.yml`: builds and publishes on every push to `main`
