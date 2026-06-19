import { defineConfig } from "astro/config";

// Default output is "static": `astro build` emits a static site into ./dist.
// No server adapter — the output must be served (e.g. `serve dist`) or started.
export default defineConfig({
  output: "static",
});
