import { BottomCta } from '@/components/site/BottomCta';
import { PageTitle } from '@/components/site/PageTitle';
import { getAbout, getSiteConfig } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const [config, about] = await Promise.all([getSiteConfig(), getAbout()]);
  return pageMetadata('/about', `關於${config.siteName}`, about.bio);
}

type Entry = { title: string; subtitle: string; startDate: string; endDate: string; bullets: string[] };

function Timeline({ id, heading, entries }: { id: string; heading: string; entries: Entry[] }) {
  if (entries.length === 0) return null;
  return (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="h2">{heading}</h2>
      <ol className="mt-6 space-y-5">
        {entries.map((entry, index) => (
          <li key={index} className="card border-l-4 border-l-pine p-5">
            <h3 className="text-lg font-bold">{entry.title}</h3>
            {entry.subtitle && <p className="font-medium text-pine">{entry.subtitle}</p>}
            {(entry.startDate || entry.endDate) && (
              <p className="text-sm text-muted">{[entry.startDate, entry.endDate].filter(Boolean).join('－')}</p>
            )}
            {entry.bullets.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
                {entry.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default async function AboutPage() {
  const [config, about] = await Promise.all([getSiteConfig(), getAbout()]);
  const join = (...parts: string[]) => parts.filter(Boolean).join('｜');

  return (
    <>
      <PageTitle title={`關於${config.siteName}`} lead={config.heroSubtitle} />
      <div className="section container-page max-w-3xl">
        <p className="whitespace-pre-line text-lg leading-8">{about.bio}</p>
        <Timeline
          id="education"
          heading="學歷"
          entries={about.education.map((e) => ({ ...e, title: e.school, subtitle: join(e.department, e.degree) }))}
        />
        <Timeline
          id="experience"
          heading="經歷"
          entries={about.experience.map((e) => ({ ...e, title: e.organization, subtitle: e.role }))}
        />
        {config.whyCompany && (
          <section aria-labelledby="why" className="mt-12">
            <h2 id="why" className="h2">為什麼是這家公司</h2>
            <p className="mt-5 whitespace-pre-line leading-8">{config.whyCompany}</p>
          </section>
        )}
      </div>
      <BottomCta resumeUrl={config.resumePdfUrl} resumeLabel={config.ctaSecondaryText} />
    </>
  );
}
