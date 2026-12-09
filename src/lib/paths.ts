/**
 * Prefix a root-relative site path with the configured base path.
 * Local builds use base "/" (no change); the GitHub Pages build serves the
 * site under "/body-diagram-atlas/". Anchors ("#…"), external and
 * protocol-relative URLs are returned unchanged.
 */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}
