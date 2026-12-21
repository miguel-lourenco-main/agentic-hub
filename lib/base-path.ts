// Optional sub-path prefix (e.g. "/my-app") for deployments not served from
// the domain root. Empty string means the app is served at "/".
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Prefixes an internal path with BASE_PATH; use for links and asset URLs.
export function withBasePath(path: string): string {
  if (!BASE_PATH) return path;
  if (!path.startsWith("/")) return `${BASE_PATH}/${path}`;
  return `${BASE_PATH}${path}`;
}

// Inverse of withBasePath: removes BASE_PATH from a runtime pathname so route
// matching works against app-relative paths.
export function stripBasePath(pathname: string): string {
  if (!BASE_PATH) return pathname;
  return pathname.startsWith(BASE_PATH)
    ? pathname.slice(BASE_PATH.length) || "/"
    : pathname;
}


