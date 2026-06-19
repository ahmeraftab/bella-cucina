import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  interactiveWidget: 'resizes-content',
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Bella Cucina · AI Concierge',
  description:
    "Chat with Sofia, Bella Cucina's AI concierge — ask about our Italian menu, reservations, dietary options, and more.",
  icons: { icon: '/favicon.ico' },
  openGraph: {
    title: 'Bella Cucina · AI Concierge',
    description:
      "Chat with Sofia, Bella Cucina's AI concierge — ask about our Italian menu, reservations, dietary options, and more.",
    type: 'website',
    url: 'https://bella-cucina.vercel.app',
    siteName: 'Bella Cucina',
  },
  twitter: {
    card: 'summary',
    title: 'Bella Cucina · AI Concierge',
    description:
      "Chat with Sofia, Bella Cucina's AI concierge — ask about our Italian menu, reservations, dietary options, and more.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full`}
    >
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
