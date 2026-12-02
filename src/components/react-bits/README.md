# React Bits components

Copied from [React Bits](https://reactbits.dev) (TypeScript + Tailwind variants, source at
github.com/DavidHDev/react-bits). React Bits is a copy-paste library: these files are ours to edit.

| File | Used for | Local changes |
| --- | --- | --- |
| `SplitText.tsx` | Hero name, letter-by-letter rise | none |
| `DotGrid.tsx` | Interactive dot field behind the hero (wrapped by `islands/HeroGrid.tsx`) | none |
| `ScrollVelocity.tsx` | The work log band (wrapped by `islands/WorkLog.tsx`) | none |
| `ScrollReveal.tsx` | The scroll-scrubbed statement under "What I do" | added a `tag` prop so it needn't be an `<h2>` |
| `SpotlightCard.tsx` | The four discipline cards | none |

To add another component, copy it from the React Bits site or repo into this folder and render it from an
`.astro` file with a `client:*` directive (for example `client:visible`).

Copyright (c) 2026 David Haz. Licensed under MIT + Commons Clause: free to use as part of a website, but the
components themselves may not be sold or redistributed on their own.
