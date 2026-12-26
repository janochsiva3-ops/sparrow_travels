import ToursView from '@/views/ToursView';
import { pageMetadata } from '@/lib/i18n/metadata';

export const metadata = pageMetadata('/tours');

export default function ToursPage() {
  return <ToursView />;
}
