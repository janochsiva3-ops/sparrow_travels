import HomeView from '@/views/HomeView';
import { pageMetadata } from '@/lib/i18n/metadata';

export async function generateMetadata({ params }) {
  return pageMetadata('/', (await params).lang);
}

export default async function HomePage({ params }) {
  return <HomeView lang={(await params).lang} />;
}
