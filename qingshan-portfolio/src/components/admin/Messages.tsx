'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import { Notice } from './Notice';
import { useNotice } from './useNotice';

type Message = { id: number; name: string; email: string; content: string; createdAt: string; read: boolean };

export function Messages() {
  const [items, setItems] = useState<Message[] | null>(null);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const { notice, success, failure } = useNotice();

  const load = useCallback(
    () => api<{ items: Message[] }>('/api/admin/messages').then((r) => setItems(r.items)).catch(failure),
    [failure],
  );

  useEffect(() => {
    void load();
  }, [load]);

  async function run(action: () => Promise<unknown>, message: string) {
    try {
      await action();
      success(message);
      await load();
    } catch (error) {
      failure(error);
    }
  }

  const shown = (items ?? []).filter((m) => !unreadOnly || !m.read);

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="h2">聯絡表單訊息</h1>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" className="h-5 w-5 accent-pine" checked={unreadOnly} onChange={(e) => setUnreadOnly(e.target.checked)} />
          只看未讀
        </label>
      </div>
      {items === null ? (
        <p className="text-muted">載入中…</p>
      ) : shown.length === 0 ? (
        <p className="text-muted">目前沒有訊息。</p>
      ) : (
        <ul className="space-y-4">
          {shown.map((m) => (
            <li key={m.id} className={`card p-5 ${m.read ? '' : 'border-l-4 border-l-pine'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold">{m.name} {!m.read && <span className="tag">未讀</span>}</p>
                <time dateTime={m.createdAt} className="text-sm text-muted">
                  {new Date(m.createdAt).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' })}
                </time>
              </div>
              <a href={`mailto:${m.email}`} className="break-all text-sm text-pine underline">{m.email}</a>
              <p className="mt-3 whitespace-pre-wrap break-words">{m.content}</p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className="btn-small"
                  onClick={() => run(() => api(`/api/admin/messages/${m.id}`, 'PATCH', { read: !m.read }), '已更新狀態')}
                >
                  標為{m.read ? '未讀' : '已讀'}
                </button>
                <button
                  type="button"
                  className="btn-small text-red-700"
                  onClick={() => window.confirm('確定刪除這則訊息？') && run(() => api(`/api/admin/messages/${m.id}`, 'DELETE'), '已刪除訊息')}
                >
                  刪除
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Notice notice={notice} />
    </>
  );
}
