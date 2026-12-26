import PrivacyView from '@/views/PrivacyView';
import { pageMetadata } from '@/lib/i18n/metadata';

export async function generateMetadata({ params }) {
  return pageMetadata('/privacy', (await params).lang);
}

export default async function PrivacyPage({ params }) {
  return <PrivacyView lang={(await params).lang} />;
}
