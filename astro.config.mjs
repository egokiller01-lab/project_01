import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://plachem.biz",
  output: "static",
  vite: { build: { assetsInlineLimit: 0 } },
});
