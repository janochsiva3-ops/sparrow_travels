// Tells phones how to install the website as an app, one version per language.
import { LANGUAGES, localizePath } from '@/lib/i18n/languages';
import { getT } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/i18n/metadata';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUAGES.map(({ code }) => ({ lang: code }));
}

export async function GET(request, { params }) {
  const { lang } = await params;
  const t = getT(lang);
  const shortcut = (name, path) => ({ name: t(name), url: localizePath(path, lang) });

  return Response.json(
    {
      id: '/',
      name: 'Sparrow Travels',
      short_name: 'Sparrow',
      description: pageMetadata('/', lang).description,
      lang,
      start_url: localizePath('/', lang),
      scope: '/',
      display: 'standalone',
      background_color: '#081b38',
      theme_color: '#081b38',
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
      shortcuts: [shortcut('Book a Trip', '/booking'), shortcut('Airport Transfers', '/airport-transfers')],
    },
    { headers: { 'Content-Type': 'application/manifest+json' } }
  );
}
