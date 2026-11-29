import { BottomCta } from '@/components/site/BottomCta';
import { PageTitle } from '@/components/site/PageTitle';
import { getCapabilities, getCertifications, getSiteConfig } from '@/lib/data';
import { CERT_TYPES } from '@/lib/options';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const categories = await getCapabilities();
  return pageMetadata('/capabilities', '行銷能力', `能力範圍：${categories.map((c) => c.name).join('、')}，以及證照與經歷。`);
}

const headings: Record<(typeof CERT_TYPES)[number], string> = {
  證照: '持有證照',
  其他: '其他證照',
  輔導經歷: '輔導經歷',
};

export default async function CapabilitiesPage() {
  const [config, categories, certifications] = await Promise.all([
    getSiteConfig(),
    getCapabilities(),
    getCertifications(),
  ]);

  return (
    <>
      <PageTitle title="行銷能力" lead={config.heroSubtitle} />
      <div className="section container-page">
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category) => (
            <section key={category.id} className="card p-5 sm:p-6">
              <h2 className="text-xl font-bold">{category.name}</h2>
              <ul className="mt-4 divide-y divide-line">
                {category.skills.map((skill) => (
                  <li key={skill.id} className="py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium">{skill.name}</span>
                      {skill.level && <span className="tag">{skill.level}</span>}
                    </div>
                    {skill.evidence && <p className="mt-1 text-sm text-muted">{skill.evidence}</p>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {(['證照', '其他', '輔導經歷'] as const).map((type) => {
          const items = certifications.filter((c) => c.type === type);
          if (items.length === 0) return null;
          return (
            <section key={type} className="mt-12">
              <h2 className="h2">{headings[type]}</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {items.map((c) => (
                  <li key={c.id} className="card p-5">
                    <h3 className="font-bold">{c.name}</h3>
                    {(c.issuer || c.year) && <p className="text-sm text-muted">{[c.issuer, c.year].filter(Boolean).join('｜')}</p>}
                    {c.note && <p className="mt-2 text-sm text-muted">{c.note}</p>}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <BottomCta resumeUrl={config.resumePdfUrl} resumeLabel={config.ctaSecondaryText} />
    </>
  );
}
