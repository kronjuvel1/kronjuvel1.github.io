// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://kronjuvel1.github.io",
  integrations: [react()],
  // Lookout was renamed Eye for i in December 2026. Keep old links (résumé, LinkedIn posts) working.
  redirects: { "/projects/lookout": "/projects/eye-for-i/" },
  vite: { plugins: [tailwindcss()] },
});
