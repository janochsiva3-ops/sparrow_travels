'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localizePath, splitPath } from '@/lib/i18n/languages';

/** A link that keeps the visitor in the language they are reading. */
export default function LocaleLink({ href, ...props }) {
  const { lang } = splitPath(usePathname());
  return <Link href={localizePath(href, lang)} {...props} />;
}
