// Prefixes static asset paths (images etc.) with the GitHub-Pages basePath.
//
// The site deploys to a project page under a subpath
// (https://volljonas45-byte.github.io/fritz-kurt-Gmbh/). `actions/configure-pages`
// auto-injects that basePath into Next's own assets (_next/…), but raw <img src="/…">
// tags are left untouched and would 404. This helper mirrors the same prefix so
// image paths resolve correctly in production while staying relative-root in dev.
const BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/fritz-kurt-Gmbh" : "");

export function asset(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${p}`;
}
