import VehiclesView from '@/views/VehiclesView';
import { pageMetadata } from '@/lib/i18n/metadata';

export const metadata = pageMetadata('/vehicles');

export default function VehiclesPage() {
  return <VehiclesView />;
}
