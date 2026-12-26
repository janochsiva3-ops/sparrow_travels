import GalleryView from '@/views/GalleryView';
import { pageMetadata } from '@/lib/i18n/metadata';

export const metadata = pageMetadata('/gallery');

export default function GalleryPage() {
  return <GalleryView />;
}
