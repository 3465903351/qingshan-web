import { PageTitle } from '@/components/site/PageTitle';
import { getSiteConfig } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const config = await getSiteConfig();
  return pageMetadata('/privacy', '隱私聲明', config.privacyNotice);
}

export default async function PrivacyPage() {
  const config = await getSiteConfig();
  return (
    <>
      <PageTitle title="隱私聲明" />
      <div className="section container-page max-w-3xl">
        <p className="whitespace-pre-line leading-8">{config.privacyNotice}</p>
      </div>
    </>
  );
}
