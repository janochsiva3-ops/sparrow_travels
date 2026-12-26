import PrivacyView from '@/views/PrivacyView';
import { pageMetadata } from '@/lib/i18n/metadata';

export const metadata = pageMetadata('/privacy');

export default function PrivacyPage() {
  return <PrivacyView />;
}
