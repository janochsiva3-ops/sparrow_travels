import AboutView from '@/views/AboutView';
import { pageMetadata } from '@/lib/i18n/metadata';

export const metadata = pageMetadata('/about');

export default function AboutPage() {
  return <AboutView />;
}
