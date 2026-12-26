import { createTranslator } from './languages';
import pages from './pages';
import shared from './shared';

export function getT(lang) {
  return createTranslator(lang, pages, shared);
}
