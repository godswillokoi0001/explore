import type { Metadata } from 'next';
import {
  Wix_Madefor_Display,
  Instrument_Sans,
  Red_Hat_Mono,
} from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/CartProvider';
import { PageTransitionShell } from '@/components/motion/PageTransitionShell';
import { CartDrawer } from '@/components/motion/CartDrawer';
import { FlyToCartOverlay } from '@/components/motion/FlyToCartOverlay';

const wixMadefor = Wix_Madefor_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-wix-madefor',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const redHatMono = Red_Hat_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-red-hat-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title:
    'Testpoint Information Technologies — Power, Protection & Connection You Can Count On',
  description:
    'Discover quality solar, security and connectivity equipment, all in one place. Browse solar panels, inverters, batteries, CCTV cameras, video doorbells, Starlink kits, solar street lights and electrical protection online, and let our team take care of delivery and professional installation.',
  openGraph: {
    title:
      'Testpoint Information Technologies — Power, Protection & Connection You Can Count On',
    description:
      'Explore solar, CCTV, Starlink and electrical protection equipment in one place. Order from the comfort of home and let our team handle delivery and professional installation in Owerri.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Testpoint Information Technologies',
    description:
      'Quality solar, CCTV, Starlink and electrical protection equipment in one place. Order from home, with delivery and professional installation.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${wixMadefor.variable} ${instrumentSans.variable} ${redHatMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary"
      >
        <CartProvider>
          <PageTransitionShell>{children}</PageTransitionShell>
          <CartDrawer />
          <FlyToCartOverlay />
        </CartProvider>
      </body>
    </html>
  );
}
