'use client';

import { useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { createTranslator, splitPath } from './languages';
import shared from './shared';

/** The visitor's language comes from the page address. Pass a dictionary to add more text. */
export function useT(extraDictionary) {
  const { lang, path } = splitPath(usePathname());
  const t = useMemo(
    () => createTranslator(lang, shared, extraDictionary || {}),
    [lang, extraDictionary]
  );
  return { t, lang, path };
}
