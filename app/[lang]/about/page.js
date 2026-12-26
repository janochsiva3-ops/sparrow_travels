import AboutView from '@/views/AboutView';
import { pageMetadata } from '@/lib/i18n/metadata';

export async function generateMetadata({ params }) {
  return pageMetadata('/about', (await params).lang);
}

export default async function AboutPage({ params }) {
  return <AboutView lang={(await params).lang} />;
}
