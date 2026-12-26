'use client';

import { useState } from 'react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useT } from '@/lib/i18n/client';
import { LANGUAGES } from '@/lib/i18n/languages';

/** The language choice in the wide menu bar: one button that opens a short list. */
export default function LanguageMenu() {
  const { t, lang } = useT();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <div
      className="lang-menu"
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <button
        type="button"
        aria-label={t('Change language')}
        aria-expanded={isOpen}
        onClick={(event) => {
          event.currentTarget.focus(); // Safari does not focus a clicked button by itself
          setIsOpen(!isOpen);
        }}
      >
        <i className="fa-solid fa-globe" aria-hidden="true"></i>
        {LANGUAGES.find(({ code }) => code === lang).name}
        <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
      </button>
      {isOpen && <LanguageSwitcher onNavigate={close} />}
    </div>
  );
}
