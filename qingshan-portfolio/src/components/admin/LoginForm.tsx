'use client';

import { useState } from 'react';
import { api } from './api';

export function LoginForm() {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api('/api/auth/login', 'POST', Object.fromEntries(new FormData(event.currentTarget)));
      // Full navigation so the new cookie applies to every server component.
      window.location.assign('/admin');
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <form method="post" action="/api/auth/login" onSubmit={submit} className="card space-y-4 p-6">
      <h1 className="text-2xl font-bold">管理員登入</h1>
      <div>
        <label htmlFor="email" className="label">Email</label>
        <input id="email" name="email" type="email" required autoComplete="username" className="input" />
      </div>
      <div>
        <label htmlFor="password" className="label">密碼</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="input" />
      </div>
      <p role="alert" className="text-sm font-medium text-red-700">{error}</p>
      <button type="submit" disabled={busy} className="btn-primary w-full">{busy ? '登入中…' : '登入'}</button>
    </form>
  );
}
