// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://kronjuvel1.github.io",
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
