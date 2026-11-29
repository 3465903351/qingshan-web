'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/', label: '首頁' },
  { href: '/about', label: '關於青山' },
  { href: '/work', label: '精選作品' },
  { href: '/capabilities', label: '行銷能力' },
  { href: '/contact', label: '聯絡我' },
];

export function Header({ siteName }: { siteName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // The nav label for the About page follows the editable site name.
  const items = links.map((l) => (l.href === '/about' ? { ...l, label: `關於${siteName}` } : l));

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-pine-dark" onClick={() => setOpen(false)}>
          <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8">
            <circle cx="23" cy="9" r="4" fill="#f2b766" />
            <path d="M1 27 12 10l6 8 3.500-4.500L31 27Z" fill="#1f5c4a" />
          </svg>
          {siteName}
        </Link>
        <button
          type="button"
          className="btn-small md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? '關閉' : '選單'}
        </button>
        <nav
          id="site-nav"
          aria-label="主要導覽"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col border-b border-line bg-white p-3 md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:p-0`}
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === item.href ? 'page' : undefined}
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-mist aria-[current=page]:bg-pine/10 aria-[current=page]:text-pine-dark"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/login" prefetch={false} className="rounded-lg px-3 py-2.5 text-xs text-muted hover:underline md:ml-3">
            管理員登入
          </Link>
        </nav>
      </div>
    </header>
  );
}
