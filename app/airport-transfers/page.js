import AirportView from '@/views/AirportView';
import { pageMetadata } from '@/lib/i18n/metadata';

export const metadata = pageMetadata('/airport-transfers');

export default function AirportPage() {
  return <AirportView />;
}
