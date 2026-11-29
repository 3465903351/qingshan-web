import Link from 'next/link';
import { BottomCta } from '@/components/site/BottomCta';
import { PageTitle } from '@/components/site/PageTitle';
import { WorkCard } from '@/components/site/WorkCard';
import { getSiteConfig, getWorks, isWorkCategory } from '@/lib/data';
import { WORK_CATEGORIES } from '@/lib/options';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

type Props = { searchParams: { category?: string | string[] } };

export function generateMetadata({ searchParams }: Props) {
  const category = isWorkCategory(searchParams.category) ? searchParams.category : undefined;
  return pageMetadata(
    category ? `/work?category=${encodeURIComponent(category)}` : '/work',
    category ? `${category}作品` : '精選作品',
    `${category ?? WORK_CATEGORIES.join('、')}作品列表與說明。`,
  );
}

export default async function WorkPage({ searchParams }: Props) {
  const category = isWorkCategory(searchParams.category) ? searchParams.category : undefined;
  const [config, works] = await Promise.all([getSiteConfig(), getWorks(category)]);
  const filters = [
    { label: '全部', href: '/work', active: !category },
    ...WORK_CATEGORIES.map((c) => ({ label: c, href: `/work?category=${encodeURIComponent(c)}`, active: c === category })),
  ];

  return (
    <>
      <PageTitle title="精選作品" lead={config.heroTagline} />
      <div className="section container-page">
        <nav aria-label="作品分類" className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <Link
              key={f.label}
              href={f.href}
              scroll={false}
              aria-current={f.active ? 'true' : undefined}
              className={f.active ? 'btn-primary' : 'btn-outline'}
            >
              {f.label}
            </Link>
          ))}
        </nav>
        <h2 className="sr-only">作品列表</h2>
        {works.length === 0 ? (
          <p className="text-muted">這個分類目前沒有作品。</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((work) => <WorkCard key={work.id} work={work} detailed />)}
          </div>
        )}
      </div>
      <BottomCta resumeUrl={config.resumePdfUrl} resumeLabel={config.ctaSecondaryText} />
    </>
  );
}
