import type { Metadata, Viewport } from 'next';
import './globals.css';
import ClientProviders from '@/components/layout/ClientProviders';

export const metadata: Metadata = {
  title: {
    default: 'NISMaster — India\'s #1 NISM Exam Prep Platform | 1000+ Questions | Lowest Price',
    template: '%s | NISMaster',
  },
  description: 'India\'s most affordable NISM & IC-38 exam preparation platform. 1,000–1,500 questions per module, prices from ₹299, real exam simulation with negative marking. Pass on your first attempt!',
  keywords: ['NISM mock test', 'NISM exam preparation', 'NISM Series V-A mock test', 'NISM equity derivatives', 'IC-38 exam prep', 'NISM certification online', 'cheap NISM test series', 'NISM mutual fund exam'],
  authors: [{ name: 'NISMaster' }],
  creator: 'NISMaster',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://nismaster.in',
    siteName: 'NISMaster',
    title: 'NISMaster — India\'s #1 NISM Exam Prep | 1000+ Questions | ₹299 Only',
    description: 'Crack NISM exams on your first attempt. 30+ modules, 1000+ questions each, prices starting ₹299.',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#0F172A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
// triggered
