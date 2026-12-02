// Optional deployment sub-path (e.g. "/agentichub"); empty when served from root.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefixes an internal path with the base path. Use for raw hrefs/asset URLs. */
export function withBasePath(path: string): string {
  if (!BASE_PATH) return path;
  if (!path.startsWith("/")) return `${BASE_PATH}/${path}`;
  return `${BASE_PATH}${path}`;
}

/** Inverse of withBasePath: removes the base path from a pathname for route matching. */
export function stripBasePath(pathname: string): string {
  if (!BASE_PATH) return pathname;
  return pathname.startsWith(BASE_PATH)
    ? pathname.slice(BASE_PATH.length) || "/"
    : pathname;
}


