import GalleryView from '@/views/GalleryView';
import { pageMetadata } from '@/lib/i18n/metadata';

export async function generateMetadata({ params }) {
  return pageMetadata('/gallery', (await params).lang);
}

export default async function GalleryPage({ params }) {
  return <GalleryView lang={(await params).lang} />;
}
