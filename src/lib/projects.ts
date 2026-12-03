import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

const newestFirst = (a: Project, b: Project) => b.data.date.valueOf() - a.data.date.valueOf();

/** The newest project marked `main: true` (falls back to the newest project overall). */
export async function getProjects(): Promise<{ main: Project; featured: Project[]; others: Project[] }> {
  const all = (await getCollection("projects")).filter((p) => !p.data.archived).sort(newestFirst);
  if (all.length === 0) throw new Error("Add at least one project in src/content/projects/");
  const main = all.find((p) => p.data.main) ?? all[0];
  // Every main project gets the large featured layout, newest first.
  const featured = [main, ...all.filter((p) => p.data.main && p !== main)];
  return { main, featured, others: all.filter((p) => !featured.includes(p)) };
}

export const buttonLabel = (p: Project) => p.data.button ?? `See the ${p.data.title} project`;
