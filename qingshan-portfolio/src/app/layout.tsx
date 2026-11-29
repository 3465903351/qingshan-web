import type { Metadata, Viewport } from 'next';
import { siteUrl } from '@/lib/seo';
import './globals.css';

export function generateMetadata(): Metadata {
  return { metadataBase: new URL(siteUrl()) };
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#143f33' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <body>{children}</body>
    </html>
  );
}
