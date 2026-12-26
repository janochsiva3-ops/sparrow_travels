import ContactView from '@/views/ContactView';
import { pageMetadata } from '@/lib/i18n/metadata';

export async function generateMetadata({ params }) {
  return pageMetadata('/contact', (await params).lang);
}

export default async function ContactPage({ params }) {
  return <ContactView lang={(await params).lang} />;
}
