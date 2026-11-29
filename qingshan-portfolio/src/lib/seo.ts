import type { Metadata } from 'next';
import { getSiteConfig } from './data';

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

export async function pageMetadata(path: string, title?: string, description?: string): Promise<Metadata> {
  const config = await getSiteConfig();
  const fullTitle = title ? `${title}｜${config.siteName}` : `${config.heroTitle}｜${config.heroEyebrow}`;
  const text = (description || config.seoDescription || config.heroTagline).replace(/\s+/g, ' ').slice(0, 160);
  const images = config.ogImageUrl ? [{ url: config.ogImageUrl, alt: fullTitle }] : undefined;
  return {
    title: fullTitle,
    description: text,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description: text,
      url: path,
      siteName: config.siteName,
      locale: 'zh_TW',
      type: 'website',
      images,
    },
    twitter: { card: images ? 'summary_large_image' : 'summary', title: fullTitle, description: text },
  };
}
