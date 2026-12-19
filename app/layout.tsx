import type { Metadata, Viewport } from 'next';
import { outfit, unbounded, jetbrainsMono } from './fonts';
import { SmoothScroll } from '@/components/SmoothScroll';
// Lenis utility classes (.lenis-smooth, .lenis-stopped, etc.) — applied
// to <html> by Lenis at runtime. Import before globals.css so Tailwind
// + our own rules can override anything specific.
import 'lenis/dist/lenis.css';
import './globals.css';

export const viewport: Viewport = { themeColor: '#050505' };

export const metadata: Metadata = {
  metadataBase: new URL('https://www.getblyth.com'),
  title: "Blyth — Everything you have. Everything you'll save.",
  description:
    "Bank accounts, SIPs, bills and daily spends in one place. Blyth does the maths and shows what you own and what you'll save this month. No bank login, no spreadsheet. 7 days free.",
  openGraph: {
    siteName: 'Blyth',
    title: "Blyth — Everything you have. Everything you'll save.",
    description: "Your money in one place, and what you'll save this month. Blyth does the maths. No bank login. 7 days free.",
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${outfit.variable} ${unbounded.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg-base font-body text-fg antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
