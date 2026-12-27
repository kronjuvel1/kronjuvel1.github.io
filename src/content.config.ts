import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per project in src/content/projects/.
// The frontmatter holds the details; the body is the project description.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    // Position on the homepage: 1 is the featured project, the rest go in the "More work" carousel.
    order: z.number().int().positive().optional(),
    // Short label for what kind of project it is, e.g. "Personal project".
    kind: z.string().optional(),
    // What area the project shows, e.g. "Infrastructure automation · DevOps".
    category: z.string().optional(),
    // One short line for the carousel card. Falls back to the summary or tagline.
    short: z.string().optional(),
    // When the project started or shipped. Among main projects, the newest one is featured.
    date: z.coerce.date(),
    // Mark your headline projects with main: true. The newest main project drives the hero button
    // and the featured section; every other project is listed under "Other projects".
    main: z.boolean().default(false),
    // Kept in the repo but not listed on the site.
    archived: z.boolean().default(false),
    // Hero button text. Defaults to "See the <title> project".
    button: z.string().optional(),
    tagline: z.string(),
    // One sentence for the featured card. Falls back to the tagline.
    summary: z.string().optional(),
    headline: z.string().optional(),
    stack: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    live: z.string().url().optional(),
    // Optional interactive walkthrough of the project, shown as a "See how it works" button.
    showcase: z.string().url().optional(),
    // Optional built-in diagram to show in the featured section.
    diagram: z.enum(["sentimo"]).optional(),
    // Optional demo video in public/, e.g. /media/project-demo.mp4, with a poster image.
    video: z.string().optional(),
    poster: z.string().optional(),
    // Captions for the demo video, a WebVTT file in public/, e.g. /media/project-demo.vtt.
    // Needed whenever the video has speech (WCAG 1.2.2).
    captions: z.string().optional(),
    // Optional featured screenshot in public/, e.g. /media/project.png. Shown in the featured
    // section when there is no video.
    image: z.string().optional(),
    // Optional dark-theme version of the screenshot, shown when the page is in dark mode.
    imageDark: z.string().optional(),
    imageAlt: z.string().optional(),
    // Optional screenshots for the case study page, shown in their own section.
    gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string() })).default([]),
    // "contain" shows a logo centered in the card tile instead of a cropped screenshot.
    imageFit: z.enum(["cover", "contain"]).default("cover"),
    // Path of a project's own detail page, e.g. /projects/lookout/. Shown as "Read the case study".
    detail: z.string().optional(),
    // Up to three short, verified facts for the featured card.
    highlights: z.array(z.string()).default([]),
    decisions: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
  }),
});

export const collections = { projects };
