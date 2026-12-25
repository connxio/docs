const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefixes root-relative paths with the configured Astro `base`. */
export function withBase<T>(path: T): T {
  if (typeof path === "string" && path.startsWith("/") && !path.startsWith("//")) {
    return `${base}${path}` as T;
  }
  return path;
}
