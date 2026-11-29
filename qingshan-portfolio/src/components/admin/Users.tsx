'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import { Notice } from './Notice';
import { useNotice } from './useNotice';

type User = { id: number; email: string; createdAt: string };

export function Users() {
  const [items, setItems] = useState<User[]>([]);
  const [currentId, setCurrentId] = useState(0);
  const [editId, setEditId] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { notice, success, failure } = useNotice();

  const load = useCallback(
    () =>
      api<{ items: User[]; currentId: number }>('/api/admin/users')
        .then((r) => {
          setItems(r.items);
          setCurrentId(r.currentId);
        })
        .catch(failure),
    [failure],
  );

  useEffect(() => {
    void load();
  }, [load]);

  function reset(user?: User) {
    setEditId(user?.id ?? null);
    setEmail(user?.email ?? '');
    setPassword('');
  }

  async function run(action: () => Promise<unknown>, message: string) {
    try {
      await action();
      success(message);
      reset();
      await load();
    } catch (error) {
      failure(error);
    }
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const body = { email, password };
    void run(
      () => (editId === null ? api('/api/admin/users', 'POST', body) : api(`/api/admin/users/${editId}`, 'PUT', body)),
      editId === null ? '已新增管理員' : '已更新管理員',
    );
  }

  return (
    <>
      <h1 className="h2 mb-5">管理員帳號</h1>
      <ul className="card mb-6 divide-y divide-line">
        {items.map((user) => (
          <li key={user.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="break-all font-semibold">{user.email}{user.id === currentId && '（目前登入）'}</p>
              <p className="text-sm text-muted">建立於 {new Date(user.createdAt).toLocaleDateString('zh-TW', { timeZone: 'Asia/Taipei' })}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" className="btn-small" onClick={() => reset(user)}>編輯／改密碼</button>
              {user.id !== currentId && (
                <button
                  type="button"
                  className="btn-small text-red-700"
                  onClick={() => window.confirm(`確定刪除 ${user.email}？`) && run(() => api(`/api/admin/users/${user.id}`, 'DELETE'), '已刪除管理員')}
                >
                  刪除
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
      <form onSubmit={submit} className="card space-y-4 p-5">
        <h2 className="text-lg font-bold">{editId === null ? '新增管理員' : '編輯管理員'}</h2>
        <div>
          <label htmlFor="user-email" className="label">Email</label>
          <input id="user-email" type="email" required className="input" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="user-password" className="label">
            {editId === null ? '密碼（至少 10 字元）' : '新密碼（不修改請留空）'}
          </label>
          <input id="user-password" type="password" minLength={10} required={editId === null} className="input" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="flex gap-3">
          <button type="submit" className="btn-primary">儲存</button>
          {editId !== null && <button type="button" className="btn-outline" onClick={() => reset()}>取消</button>}
        </div>
      </form>
      <Notice notice={notice} />
    </>
  );
}
