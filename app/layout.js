import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import { Analytics } from '@vercel/analytics/next';
import { pageMetadata } from '@/lib/i18n/metadata';
import { siteUrl } from '@/lib/siteUrl';

const { title, description } = pageMetadata('/');

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  manifest: '/app-manifest/en',
  appleWebApp: { title: 'Sparrow', statusBarStyle: 'default' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
  themeColor: '#081b38',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
        <Analytics />
      </body>
    </html>
  );
}
