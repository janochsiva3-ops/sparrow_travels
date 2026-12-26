export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'si', name: 'සිංහල' },
];

// Languages that live under their own address, such as /ta/tours
export const PREFIXED_LANGUAGES = ['ta', 'si'];

const DICTIONARY_INDEX = { ta: 0, si: 1 };

/** Splits "/ta/tours" into { lang: "ta", path: "/tours" }. */
export function splitPath(pathname) {
  const [, first] = (pathname || '/').split('/');
  if (!PREFIXED_LANGUAGES.includes(first)) return { lang: 'en', path: pathname || '/' };
  return { lang: first, path: pathname.slice(first.length + 1) || '/' };
}

/** Adds the language to a site path. Other links are returned unchanged. */
export function localizePath(href, lang) {
  if (lang === 'en' || typeof href !== 'string' || !href.startsWith('/')) return href;
  return href === '/' ? `/${lang}` : `/${lang}${href.startsWith('/#') ? href.slice(1) : href}`;
}

/** Returns t(text, values). Text with no translation stays in English. */
export function createTranslator(lang, ...dictionaries) {
  return (text, values) => {
    let result = text;
    if (lang !== 'en') {
      const entry = dictionaries.map((dictionary) => dictionary[text]).find(Boolean);
      result = entry?.[DICTIONARY_INDEX[lang]] || text;
    }
    return values ? result.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match) : result;
  };
}

/** Turns "5 hrs 15 min" into the visitor's language. */
export function formatDuration(time, lang) {
  if (lang === 'en') return time.replace(' 00 min', '');
  const hours = Number(time.match(/(\d+) hr/)?.[1] || 0);
  const minutes = Number(time.match(/(\d+) min/)?.[1] || 0);
  const parts =
    lang === 'ta'
      ? [hours && `${hours} மணி`, minutes && `${minutes} நிமிடம்`]
      : [hours && `පැය ${hours}`, minutes && `විනාඩි ${minutes}`];
  return parts.filter(Boolean).join(' ');
}
