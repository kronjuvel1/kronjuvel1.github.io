import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

// Projects with an `order` come first in that order; the rest follow, newest first.
const byOrder = (a: Project, b: Project) =>
  (a.data.order ?? 999) - (b.data.order ?? 999) || b.data.date.valueOf() - a.data.date.valueOf();

/** Every listed project, in homepage order. The first is featured; the rest go in the carousel. */
export async function getProjects(): Promise<{ main: Project; others: Project[]; all: Project[] }> {
  const all = (await getCollection("projects")).filter((p) => !p.data.archived).sort(byOrder);
  if (all.length === 0) throw new Error("Add at least one project in src/content/projects/");
  return { main: all[0], others: all.slice(1), all };
}

/** Two-digit project number shown on the site: 01, 02, … */
export const projectNumber = (all: Project[], p: Project) => String(all.findIndex((x) => x.id === p.id) + 1).padStart(2, "0");
