import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // Keep the spaces between inline elements, as Astro 4 did.
  compressHTML: true,
  site: "https://holdking.yapplic.com",
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern-compiler",
        },
      },
    },
  },
  integrations: [react()],
});
