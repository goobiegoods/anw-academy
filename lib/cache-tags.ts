/**
 * Shared reads that every page makes are cached across requests (Next's data
 * cache, unstable_cache) and expired on demand when the Office saves.
 * See design/ARCHITECTURE.md › Scale.
 */
export const TAGS = {
  copy: "site-copy",
  flags: "switches",
  catalog: "catalog",
} as const;

/** Safety net: even without an Office save, cached shared reads refresh hourly. */
export const SHARED_REVALIDATE_SECONDS = 3600;
