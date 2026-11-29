'use client';

import { useState } from 'react';

type Status = { ok: boolean; text: string } | null;

export function ContactForm() {
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus(null);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      form.reset();
      setStatus({ ok: true, text: '訊息已送出，謝謝您的來訊。' });
    } catch (error) {
      const text = error instanceof Error && !(error instanceof TypeError) && !(error instanceof SyntaxError) ? error.message : '';
      setStatus({ ok: false, text: text || '送出失敗，請稍後再試。' });
    } finally {
      setSending(false);
    }
  }

  return (
    // method="post" keeps the fields out of the URL if scripts have not loaded yet.
    <form method="post" action="/api/contact" onSubmit={submit} className="card space-y-4 p-5 sm:p-7">
      <h2 className="text-xl font-bold">留言給我</h2>
      <div>
        <label htmlFor="name" className="label">姓名／公司</label>
        <input id="name" name="name" required maxLength={80} autoComplete="name" className="input" />
      </div>
      <div>
        <label htmlFor="email" className="label">Email</label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className="input" />
      </div>
      <div>
        <label htmlFor="content" className="label">訊息內容</label>
        <textarea id="content" name="content" required maxLength={3000} rows={6} className="input" />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">請勿填寫</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="text-sm text-muted">
        送出即表示您同意<a href="/privacy" className="underline">隱私聲明</a>。
      </p>
      <button type="submit" disabled={sending} className="btn-primary">{sending ? '送出中…' : '送出訊息'}</button>
      <p role="status" aria-live="polite" className={status?.ok ? 'font-medium text-pine' : 'font-medium text-red-700'}>
        {status?.text}
      </p>
    </form>
  );
}
