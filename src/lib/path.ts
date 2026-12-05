/**
 * Normalise a page path to the public clean URL: "/work.html" -> "/work",
 * "/index.html" -> "/", "/about/" -> "/about".
 */
export function cleanPath(pathname: string): string {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '');
  return p === '' ? '/' : p;
}
