// Lovable's build checker expects the standard TanStack Start Cloudflare output in dist/.
// Use `vite.config.vercel.ts` via `bun run build:vercel` when deploying this repo to Vercel.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig();
