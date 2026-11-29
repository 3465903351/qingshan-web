'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="container-page py-24 text-center">
      <h1 className="h2">頁面暫時無法載入</h1>
      <p className="mt-3 text-muted">請稍後再試一次。</p>
      <button type="button" onClick={reset} className="btn-primary mt-6">重新載入</button>
    </main>
  );
}
