import HomeView from '@/views/HomeView';
import { pageMetadata } from '@/lib/i18n/metadata';

export const metadata = pageMetadata('/');

export default function HomePage() {
  return <HomeView />;
}
