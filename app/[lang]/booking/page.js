import BookingView from '@/views/BookingView';
import { pageMetadata } from '@/lib/i18n/metadata';

export async function generateMetadata({ params }) {
  return pageMetadata('/booking', (await params).lang);
}

export default async function BookingPage({ params }) {
  return <BookingView lang={(await params).lang} />;
}
