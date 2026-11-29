import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { getSiteConfig } from '@/lib/data';

// Content is edited in the admin, so every request reads the database.
export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const config = await getSiteConfig();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:bg-white focus:p-3">跳到主要內容</a>
      <Header siteName={config.siteName} />
      <main id="main" className="flex-1">{children}</main>
      <Footer name={config.heroTitle} />
    </div>
  );
}
