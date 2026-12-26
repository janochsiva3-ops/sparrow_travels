import GalleryManager from '@/components/GalleryManager';

export const metadata = {
  title: 'Manage Gallery – Sparrow Travels',
  robots: { index: false, follow: false },
};

export default function ManageGalleryPage() {
  return (
    <section className="section gallery-manager">
      <div className="container">
        <h1>Manage Gallery</h1>
        <GalleryManager />
      </div>
    </section>
  );
}
