import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container-page py-24 text-center">
      <h1 className="h2">找不到這個頁面</h1>
      <Link href="/" className="btn-primary mt-6">回首頁</Link>
    </main>
  );
}
