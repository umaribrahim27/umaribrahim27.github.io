import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// User site: served at the root of https://umaribrahim27.github.io
export default defineConfig({
  site: "https://umaribrahim27.github.io",
  vite: { plugins: [tailwindcss()] },
});
