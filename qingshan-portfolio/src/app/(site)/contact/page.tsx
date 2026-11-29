import { ContactForm } from '@/components/site/ContactForm';
import { PageTitle } from '@/components/site/PageTitle';
import { ResumeLink } from '@/components/site/ResumeLink';
import { getContactInfo, getSiteConfig } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const config = await getSiteConfig();
  return pageMetadata('/contact', '聯絡我', `聯絡${config.heroTitle}：留言表單與聯絡方式。`);
}

export default async function ContactPage() {
  const [config, info] = await Promise.all([getSiteConfig(), getContactInfo()]);
  const rows = [
    { label: 'Email', value: info?.email, href: info?.email ? `mailto:${info.email}` : '' },
    { label: '電話', value: info?.phone, href: info?.phone ? `tel:${info.phone.replace(/[^\d+]/g, '')}` : '' },
    { label: '所在地', value: info?.location, href: '' },
    { label: '個人網站', value: info?.website, href: info?.website },
    { label: 'LinkedIn', value: info?.linkedin, href: info?.linkedin },
    { label: 'GitHub', value: info?.github, href: info?.github },
  ].filter((row) => row.value);

  return (
    <>
      <PageTitle title="聯絡我" lead={config.heroEyebrow} />
      <div className="section container-page grid items-start gap-8 md:grid-cols-[2fr_3fr]">
        <section aria-labelledby="info">
          <h2 id="info" className="text-xl font-bold">聯絡方式</h2>
          <dl className="mt-4 space-y-4">
            {rows.map((row) => (
              <div key={row.label}>
                <dt className="text-sm text-muted">{row.label}</dt>
                <dd className="break-all font-medium">
                  {row.href ? (
                    <a
                      href={row.href}
                      className="text-pine underline underline-offset-4"
                      {...(row.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6"><ResumeLink url={config.resumePdfUrl} label={config.ctaSecondaryText} /></div>
        </section>
        <ContactForm />
      </div>
    </>
  );
}
