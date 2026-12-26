import Link from '@/components/LocaleLink';
import GalleryGrid from '@/components/GalleryGrid';
import { getGalleryPhotos } from '@/lib/gallery/store';
import { getT } from '@/lib/i18n/server';

export default async function GalleryView({ lang = 'en' }) {
  const t = getT(lang);
  // A caption typed once is shown in every language, unless a translation was added
  const photos = (await getGalleryPhotos()).map(({ caption, ...photo }) => ({
    ...photo,
    caption: caption[lang] || caption.en || caption.ta || caption.si || '',
  }));

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t('Home')}</Link> <span>/</span> <span>{t('Gallery')}</span>
          </div>
          <h1>{t('Photo Gallery')}</h1>
          <p>{t('Moments from our trips around Sri Lanka.')}</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          {photos.length > 0 ? (
            <GalleryGrid photos={photos} />
          ) : (
            <p className="text-center">{t('New photos are coming soon.')}</p>
          )}
        </div>
      </section>
    </>
  );
}
