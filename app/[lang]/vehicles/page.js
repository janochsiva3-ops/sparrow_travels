import VehiclesView from '@/views/VehiclesView';
import { pageMetadata } from '@/lib/i18n/metadata';

export async function generateMetadata({ params }) {
  return pageMetadata('/vehicles', (await params).lang);
}

export default async function VehiclesPage({ params }) {
  return <VehiclesView lang={(await params).lang} />;
}
