/**
 * Tiny TTL cache for upstream API calls (YouTube quota is limited).
 * Uses the Workers Cache API (shared across requests in a data center) when available,
 * with an in-memory fallback for `next dev`.
 */
const memory = new Map<string, { exp: number; value: unknown }>();

export async function cached<T>(key: string, ttlSeconds: number, load: () => Promise<T>): Promise<T> {
  const now = Date.now();
  const hit = memory.get(key);
  if (hit && hit.exp > now) return hit.value as T;

  const cfCache: Cache | undefined =
    typeof caches !== "undefined" ? (caches as unknown as { default?: Cache }).default : undefined;
  const cacheKey = new Request(`https://cache.internal/${encodeURIComponent(key)}`);

  if (cfCache) {
    try {
      const res = await cfCache.match(cacheKey);
      if (res) {
        const value = (await res.json()) as T;
        memory.set(key, { exp: now + ttlSeconds * 1000, value });
        return value;
      }
    } catch {
      /* fall through */
    }
  }

  const value = await load();
  memory.set(key, { exp: now + ttlSeconds * 1000, value });
  if (cfCache) {
    try {
      await cfCache.put(
        cacheKey,
        new Response(JSON.stringify(value), { headers: { "Content-Type": "application/json", "Cache-Control": `max-age=${ttlSeconds}` } }),
      );
    } catch {
      /* ignore */
    }
  }
  return value;
}
