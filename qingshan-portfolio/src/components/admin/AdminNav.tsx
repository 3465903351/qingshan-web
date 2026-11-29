'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { api } from './api';

const links = [
  ['/admin', '儀表板'],
  ['/admin/site', '首頁設定'],
  ['/admin/about', '關於我'],
  ['/admin/works', '作品'],
  ['/admin/skills', '能力'],
  ['/admin/certifications', '證照'],
  ['/admin/contact', '聯絡資訊'],
  ['/admin/messages', '訊息'],
  ['/admin/users', '帳號'],
];

export function AdminNav({ email }: { email: string }) {
  const pathname = usePathname();
  const [error, setError] = useState('');

  async function logout() {
    try {
      await api('/api/auth/logout', 'POST');
      window.location.assign('/login');
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <header className="border-b border-line bg-white">
      <div className="container-page py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-bold text-pine-dark">網站後台 <span className="break-all text-sm font-normal text-muted">{email}</span></p>
          <div className="flex gap-2">
            <a href="/" target="_blank" className="btn-small">查看網站</a>
            <button type="button" onClick={logout} className="btn-small">登出</button>
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <nav aria-label="後台導覽" className="mt-3 flex flex-wrap gap-1">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              prefetch={false}
              aria-current={pathname === href ? 'page' : undefined}
              className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-mist aria-[current=page]:bg-pine aria-[current=page]:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
