import BookingView from '@/views/BookingView';
import { pageMetadata } from '@/lib/i18n/metadata';

export const metadata = pageMetadata('/booking');

export default function BookingPage() {
  return <BookingView />;
}
