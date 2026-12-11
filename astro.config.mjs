// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://kronjuvel1.github.io",
  // The IBM i project was called Lookout, then Eye for i, and is now Lookout for i.
  // Keep every old link (résumé, LinkedIn posts) working.
  redirects: { "/projects/eye-for-i": "/projects/lookout/" },
  vite: { plugins: [tailwindcss()] },
});
