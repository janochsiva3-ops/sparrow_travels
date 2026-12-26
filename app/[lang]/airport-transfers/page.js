import AirportView from '@/views/AirportView';
import { pageMetadata } from '@/lib/i18n/metadata';

export async function generateMetadata({ params }) {
  return pageMetadata('/airport-transfers', (await params).lang);
}

export default async function AirportPage({ params }) {
  return <AirportView lang={(await params).lang} />;
}
