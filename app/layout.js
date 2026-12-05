import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollEnhancements from '@/components/ScrollEnhancements';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://relsym.com'),
  title: { default: 'RELSYM | Semiconductor Reliability Intelligence', template: '%s | RELSYM' },
  description:
    'RELSYM is a multi-scale, physics-based reliability simulation platform for semiconductor CMOS technology and design — an IIT Bombay spinout.',
  icons: { icon: '/brand/logo.png' },
  openGraph: { title: 'RELSYM', description: 'Reliable Platform for Reliability Simulation', type: 'website', images: ['/images/wafer.webp'] },
};

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <ScrollEnhancements />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
