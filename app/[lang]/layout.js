import { notFound } from 'next/navigation';
import { PREFIXED_LANGUAGES } from '@/lib/i18n/languages';

export function generateStaticParams() {
  return PREFIXED_LANGUAGES.map((lang) => ({ lang }));
}

// The installed app opens in the language it was installed from
export async function generateMetadata({ params }) {
  const { lang } = await params;
  return PREFIXED_LANGUAGES.includes(lang) ? { manifest: `/app-manifest/${lang}` } : {};
}

// Tamil lives under /ta and Sinhala under /si. Any other first word is a 404.
// (`dynamicParams = false` would also turn the gallery into a 404 after each save.)
export default async function LanguageLayout({ children, params }) {
  const { lang } = await params;
  if (!PREFIXED_LANGUAGES.includes(lang)) notFound();
  return <div lang={lang}>{children}</div>;
}
