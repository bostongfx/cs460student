/** Prefix local public assets when the site is hosted under a repository path. */
export function assetPath(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return base && (path === base || path.startsWith(`${base}/`)) ? path : `${base}${path}`;
}
