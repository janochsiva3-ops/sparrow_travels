import ToursView from '@/views/ToursView';
import { pageMetadata } from '@/lib/i18n/metadata';

export async function generateMetadata({ params }) {
  return pageMetadata('/tours', (await params).lang);
}

export default async function ToursPage({ params }) {
  return <ToursView lang={(await params).lang} />;
}
