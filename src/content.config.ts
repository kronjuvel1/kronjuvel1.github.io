import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per project in src/content/projects/.
// The frontmatter holds the details; the body is the project description.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    // When the project started or shipped. Among main projects, the newest one is featured.
    date: z.coerce.date(),
    // Mark your headline projects with main: true. The newest main project drives the hero button
    // and the featured section; every other project is listed under "Other projects".
    main: z.boolean().default(false),
    // Hero button text. Defaults to "See the <title> project".
    button: z.string().optional(),
    tagline: z.string(),
    headline: z.string().optional(),
    stack: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    live: z.string().url().optional(),
    // Optional built-in diagram to show in the featured section.
    diagram: z.enum(["corebank"]).optional(),
    decisions: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
  }),
});

export const collections = { projects };
