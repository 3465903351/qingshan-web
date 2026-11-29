import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  await requireAdmin();
  const [works, skills, certifications, unread, config, contact, worksWithoutImage] = await Promise.all([
    db.work.count(),
    db.skill.count(),
    db.certification.count(),
    db.message.count({ where: { read: false } }),
    db.siteConfig.findUnique({ where: { id: 1 } }),
    db.contactInfo.findUnique({ where: { id: 1 } }),
    db.work.count({ where: { imageUrl: '' } }),
  ]);

  const stats = [
    { label: '作品', value: works, href: '/admin/works' },
    { label: '能力項目', value: skills, href: '/admin/skills' },
    { label: '證照與經歷', value: certifications, href: '/admin/certifications' },
    { label: '未讀訊息', value: unread, href: '/admin/messages' },
  ];

  const todos = [
    !config?.resumePdfUrl && { text: '填寫履歷 PDF 網址（目前網站不顯示下載按鈕）', href: '/admin/site' },
    !config?.whyCompany && { text: '填寫「為什麼是這家公司」（目前網站不顯示此區塊）', href: '/admin/site' },
    (!contact?.email || contact.email.endsWith('@example.com')) && { text: '把聯絡資訊的範例 Email 改成你的 Email', href: '/admin/contact' },
    contact?.location?.startsWith('（') && { text: '填寫所在地或清空範例文字', href: '/admin/contact' },
    worksWithoutImage > 0 && { text: `有 ${worksWithoutImage} 件作品尚未設定圖片網址`, href: '/admin/works' },
  ].filter((t): t is { text: string; href: string } => Boolean(t));

  return (
    <>
      <h1 className="h2 mb-6">儀表板</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} prefetch={false} className="card p-5 hover:border-pine">
            <p className="text-3xl font-extrabold text-pine-dark">{s.value}</p>
            <p className="text-sm text-muted">{s.label}</p>
          </Link>
        ))}
      </div>
      {todos.length > 0 && (
        <section className="card mt-8 p-5">
          <h2 className="text-lg font-bold">投遞前待完成</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {todos.map((t) => (
              <li key={t.text}><Link href={t.href} prefetch={false} className="text-pine underline">{t.text}</Link></li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
