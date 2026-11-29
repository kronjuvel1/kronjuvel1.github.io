import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

const newestFirst = (a: Project, b: Project) => b.data.date.valueOf() - a.data.date.valueOf();

/** The newest project marked `main: true` (falls back to the newest project overall). */
export async function getProjects(): Promise<{ main: Project; others: Project[] }> {
  const all = (await getCollection("projects")).sort(newestFirst);
  if (all.length === 0) throw new Error("Add at least one project in src/content/projects/");
  const main = all.find((p) => p.data.main) ?? all[0];
  return { main, others: all.filter((p) => p !== main) };
}

export const buttonLabel = (p: Project) => p.data.button ?? `See the ${p.data.title} project`;
