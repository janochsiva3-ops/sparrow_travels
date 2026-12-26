import { languageAlternates, PAGE_PATHS } from '@/lib/i18n/metadata';
import { LANGUAGES } from '@/lib/i18n/languages';

export default function sitemap() {
  return PAGE_PATHS.flatMap((path) => {
    const languages = languageAlternates(path);
    return LANGUAGES.map(({ code }) => ({ url: languages[code], alternates: { languages } }));
  });
}
