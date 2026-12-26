'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useT } from '@/lib/i18n/client';
import { LANGUAGES, localizePath } from '@/lib/i18n/languages';

export default function LanguageSwitcher({ className = '', onNavigate }) {
  const { t, lang, path } = useT();

  // The page frame is shared by all languages, so set the page language here
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t('Language')}>
      {LANGUAGES.map(({ code, name }) => (
        <Link
          key={code}
          href={localizePath(path, code)}
          lang={code}
          hrefLang={code}
          className={code === lang ? 'active' : ''}
          aria-current={code === lang ? 'true' : undefined}
          onClick={onNavigate}
        >
          {name}
        </Link>
      ))}
    </div>
  );
}
