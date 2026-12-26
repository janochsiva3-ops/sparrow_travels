import ContactView from '@/views/ContactView';
import { pageMetadata } from '@/lib/i18n/metadata';

export const metadata = pageMetadata('/contact');

export default function ContactPage() {
  return <ContactView />;
}
