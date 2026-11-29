import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin/LoginForm';
import { getAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: '管理員登入', robots: { index: false, follow: false } };

export default async function LoginPage() {
  // Checked against the database, so a stale cookie cannot cause a redirect loop.
  if (await getAdmin()) redirect('/admin');
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4">
      <LoginForm />
      <Link href="/" className="mt-5 text-center text-sm text-muted underline">回到網站首頁</Link>
    </main>
  );
}
