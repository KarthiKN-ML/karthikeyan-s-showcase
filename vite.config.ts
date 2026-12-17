// @lovable.dev/vite-tanstack-config includes TanStack Start, React, Tailwind,
// tsConfigPaths, Nitro (auto-detects Vercel), etc. Do NOT add those plugins manually.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // SSR entry used by TanStack Start / Nitro
    server: { entry: "server" },
  },
});
