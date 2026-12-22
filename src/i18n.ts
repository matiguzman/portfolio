// ─────────────────────────────────────────────────────────────
// Idiomas del sitio. Inglés vive en "/", español en "/es/".
// ─────────────────────────────────────────────────────────────

export type Lang = 'en' | 'es';
export const LANGS: Lang[] = ['en', 'es'];

/** Idioma de una URL: todo lo que parte con /es es español. */
export function langFromPath(pathname: string): Lang {
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en';
}

/** Ruta sin el prefijo de idioma: /es/work/x → /work/x */
export function basePath(pathname: string): string {
  if (pathname === '/es' || pathname === '/es/') return '/';
  return pathname.startsWith('/es/') ? pathname.slice(3) : pathname;
}

/** Agrega el prefijo del idioma a una ruta interna: ('/work/x', 'es') → /es/work/x */
export function href(path: string, lang: Lang): string {
  if (lang === 'en') return path;
  if (path === '/') return '/es/';
  if (path.startsWith('/#')) return '/es/' + path.slice(1);
  return '/es' + path;
}

/** La misma página en el otro idioma. */
export function switchPath(pathname: string, to: Lang): string {
  return href(basePath(pathname), to);
}
