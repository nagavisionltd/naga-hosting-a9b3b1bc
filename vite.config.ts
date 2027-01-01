// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isWorkerPreview = process.env.CF_WORKER_PREVIEW === "1";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    // Keep the static SPA shell for the cPanel production build. Cloudflare branch
    // previews use Worker SSR output to avoid the Nitro/SPA prerender preview bug.
    spa: { enabled: !isWorkerPreview },
  },
  vite: {
    server: {
      allowedHosts: true,
    },
  },
});
