import Link from 'next/link';
import { BottomCta } from '@/components/site/BottomCta';
import { ResumeLink } from '@/components/site/ResumeLink';
import { WorkCard } from '@/components/site/WorkCard';
import { getCapabilities, getCertifications, getFeaturedWorks, getSiteConfig } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const generateMetadata = () => pageMetadata('/');

export default async function HomePage() {
  const [config, works, categories, certifications] = await Promise.all([
    getSiteConfig(),
    getFeaturedWorks(),
    getCapabilities(),
    getCertifications(),
  ]);
  const held = certifications.filter((c) => c.type !== '輔導經歷');
  const coaching = certifications.filter((c) => c.type === '輔導經歷');
  const tools = categories.flatMap((c) => c.skills);

  return (
    <>
      <section className="relative overflow-hidden bg-pine-dark text-white">
        <svg aria-hidden="true" viewBox="0 0 1200 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-32 w-full sm:h-48">
          <path d="M0 220V150L210 60l170 90 230-130 250 150 150-80 190 100v30Z" fill="#fff" fillOpacity=".06" />
          <path d="M0 220v-40l280-70 220 80 260-90 440 100v20Z" fill="#fff" fillOpacity=".06" />
        </svg>
        <div className="container-page relative py-16 sm:py-24">
          <p className="mb-4 inline-block rounded-full border border-amber px-4 py-1 text-sm font-semibold text-amber">
            {config.heroEyebrow}
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{config.heroTitle}</h1>
          <p className="mt-4 text-xl font-semibold text-[#cfe6d9] sm:text-2xl">{config.heroSubtitle}</p>
          <p className="mt-4 max-w-2xl text-lg">{config.heroTagline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/work" className="btn bg-amber text-ink hover:bg-white">{config.ctaPrimaryText}</Link>
            <ResumeLink url={config.resumePdfUrl} label={config.ctaSecondaryText} className="btn border border-white/60 hover:bg-white/10" />
            <Link href="/contact" className="btn border border-white/60 hover:bg-white/10">聯絡我</Link>
          </div>
        </div>
      </section>

      {works.length > 0 && (
        <section className="section container-page" aria-labelledby="featured">
          <div className="mb-7 flex items-end justify-between gap-4">
            <h2 id="featured" className="h2">精選作品</h2>
            <Link href="/work" className="py-1 text-sm font-semibold text-pine underline underline-offset-4">全部作品</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {works.map((work) => <WorkCard key={work.id} work={work} />)}
          </div>
        </section>
      )}

      {categories.length > 0 && (
        <section className="section border-y border-line bg-white" aria-labelledby="skills">
          <div className="container-page">
            <div className="mb-7 flex items-end justify-between gap-4">
              <h2 id="skills" className="h2">能力快覽</h2>
              <Link href="/capabilities" className="py-1 text-sm font-semibold text-pine underline underline-offset-4">全部能力</Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {categories.slice(0, 3).map((category) => (
                <div key={category.id} className="border-t-4 border-pine pt-4">
                  <h3 className="text-lg font-bold">{category.name}</h3>
                  <ul className="mt-3 space-y-2 text-muted">
                    {category.skills.map((skill) => <li key={skill.id}>{skill.name}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(certifications.length > 0 || tools.length > 0) && (
        <section className="section container-page space-y-8" aria-labelledby="certs">
          <h2 id="certs" className="h2">證照與工具</h2>
          {held.length > 0 && (
            <div>
              <h3 className="mb-3 font-semibold">持有證照</h3>
              <ul className="flex flex-wrap gap-2">
                {held.map((c) => <li key={c.id} className="card px-4 py-2 text-sm font-medium">{c.name}</li>)}
              </ul>
            </div>
          )}
          {coaching.length > 0 && (
            <div>
              <h3 className="mb-3 font-semibold">輔導經歷</h3>
              <ul className="space-y-1 text-muted">
                {coaching.map((c) => <li key={c.id}>{c.name}{c.note && `：${c.note}`}</li>)}
              </ul>
            </div>
          )}
          {tools.length > 0 && (
            <div>
              <h3 className="mb-3 font-semibold">工具與技能</h3>
              <ul className="flex flex-wrap gap-2">
                {tools.map((skill) => <li key={skill.id} className="tag">{skill.name}</li>)}
              </ul>
            </div>
          )}
        </section>
      )}

      {config.whyCompany && (
        <section className="section border-t border-line bg-white" aria-labelledby="why">
          <div className="container-page max-w-3xl">
            <h2 id="why" className="h2">為什麼是這家公司</h2>
            <p className="mt-5 whitespace-pre-line text-lg leading-8">{config.whyCompany}</p>
          </div>
        </section>
      )}

      <BottomCta resumeUrl={config.resumePdfUrl} resumeLabel={config.ctaSecondaryText} />
    </>
  );
}
