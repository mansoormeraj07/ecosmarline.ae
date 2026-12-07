// Tiny HTML helpers. Everything that could contain user/content text goes through esc().

export const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const attr = esc;

// Join helper that drops falsy parts (lets templates use `cond && html`).
export const h = (strings, ...vals) =>
  strings.reduce((out, s, i) => {
    const v = vals[i - 1];
    const val = Array.isArray(v) ? v.filter((x) => x !== false && x != null).join('') : v === false || v == null ? '' : v;
    return out + val + s;
  });

export const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const urlFor = (path) => (path === '' || path === '/' ? '/' : `/${path.replace(/^\/|\/$/g, '')}/`);
