import Link from 'next/link';

export function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t border-line bg-white py-8 text-sm text-muted">
      <div className="container-page flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p>© {new Date().getFullYear()} {name}</p>
        <div className="flex gap-5">
          <Link href="/privacy" className="py-1 hover:underline">隱私聲明</Link>
          <Link href="/login" prefetch={false} className="py-1 hover:underline">管理員登入</Link>
        </div>
      </div>
    </footer>
  );
}
