import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

export default defineCloudflareConfig({
  // Persists ISR / fetch cache in R2 (binding NEXT_INC_CACHE_R2_BUCKET in wrangler.jsonc).
  incrementalCache: r2IncrementalCache,
});
