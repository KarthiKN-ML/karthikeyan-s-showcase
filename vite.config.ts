// @lovable.dev/vite-tanstack-config already includes TanStack Start, React, Tailwind,
// tsConfigPaths, Nitro, etc. Do NOT add those plugins manually.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // Disable Cloudflare Workers adapter so Nitro builds for Vercel Functions
  cloudflare: false,
  tanstackStart: {
    server: { entry: "server" },
  },
});
