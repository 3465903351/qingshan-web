'use client';

import { useCallback, useEffect, useState } from 'react';
import { RESOURCES, type ResourceName } from '@/lib/fields';
import { api } from './api';
import { emptyValues, FieldInput, type CategoryOption, type Values } from './FieldInput';
import { Notice } from './Notice';
import { useNotice } from './useNotice';

type Item = Values & { id: number; sortOrder: number };

type Props = {
  resource: ResourceName;
  /** Change to force a reload (skills depend on categories). */
  refreshKey?: number;
  onChanged?: () => void;
};

export function ResourceManager({ resource, refreshKey = 0, onChanged }: Props) {
  const { title, noun, fields } = RESOURCES[resource];
  const base = `/api/admin/${resource}`;
  const [items, setItems] = useState<Item[] | null>(null);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [editing, setEditing] = useState<{ id: number | null; values: Values } | null>(null);
  const [busy, setBusy] = useState(false);
  const { notice, success, failure } = useNotice();
  const grouped = resource === 'skills';

  const load = useCallback(async () => {
    try {
      const [list, cats] = await Promise.all([
        api<{ items: Item[] }>(base),
        grouped ? api<{ items: CategoryOption[] }>('/api/admin/skill-categories') : null,
      ]);
      setItems(list.items);
      if (cats) setCategories(cats.items);
    } catch (error) {
      failure(error);
    }
  }, [base, grouped, failure]);

  useEffect(() => {
    void load();
  }, [load, refreshKey]);

  /** Runs a write, reports the result, then reloads from the database. */
  async function run(action: () => Promise<unknown>, message: string) {
    setBusy(true);
    try {
      await action();
      await load();
      onChanged?.();
      success(message);
      return true;
    } catch (error) {
      failure(error);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!editing) return;
    const { id, values } = editing;
    const ok = await run(
      () => (id === null ? api(base, 'POST', values) : api(`${base}/${id}`, 'PUT', values)),
      id === null ? `已新增${noun}` : `已更新${noun}`,
    );
    if (ok) setEditing(null);
  }

  function remove(item: Item) {
    const warning = resource === 'skill-categories' ? '此分類底下的所有能力項目也會一併刪除。' : '';
    if (!window.confirm(`確定刪除「${item.title ?? item.name}」？${warning}`)) return;
    if (editing?.id === item.id) setEditing(null);
    void run(() => api(`${base}/${item.id}`, 'DELETE'), `已刪除${noun}`);
  }

  function move(group: Item[], index: number, step: number) {
    const ids = group.map((i) => i.id);
    [ids[index], ids[index + step]] = [ids[index + step], ids[index]];
    void run(() => api(`${base}/reorder`, 'POST', { ids }), '已更新排序');
  }

  function startNew() {
    const nextOrder = Math.max(-1, ...(items ?? []).map((i) => i.sortOrder)) + 1;
    setEditing({ id: null, values: { ...emptyValues(fields), sortOrder: nextOrder } });
  }

  const groups = grouped
    ? categories.map((c) => ({ key: c.id, heading: c.name, rows: (items ?? []).filter((i) => i.categoryId === c.id) }))
    : [{ key: 0, heading: '', rows: items ?? [] }];

  const form = editing && (
    <form onSubmit={save} className="card mb-5 space-y-4 border-2 border-pine p-5">
      <h3 className="text-lg font-bold">{editing.id === null ? `新增${noun}` : `編輯${noun}`}</h3>
      {fields.map((field, i) => (
        <div key={`${editing.id}-${field.name}`} ref={i === 0 ? (el) => { if (el && !el.dataset.seen) { el.dataset.seen = '1'; el.scrollIntoView({ block: 'center' }); } } : undefined}>
          <FieldInput
            idPrefix={resource}
            field={field}
            categories={categories}
            value={editing.values[field.name]}
            onChange={(value) => setEditing((c) => c && { ...c, values: { ...c.values, [field.name]: value } })}
          />
        </div>
      ))}
      <div className="flex gap-3">
        <button type="submit" disabled={busy} className="btn-primary">{busy ? '儲存中…' : '儲存'}</button>
        <button type="button" className="btn-outline" onClick={() => setEditing(null)}>取消</button>
      </div>
    </form>
  );

  return (
    <section className="mb-10">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="h2">{title}</h2>
        <button type="button" className="btn-primary" onClick={startNew}>新增{noun}</button>
      </div>
      {form}
      {items === null ? (
        <p className="text-muted">載入中…</p>
      ) : items.length === 0 ? (
        <p className="text-muted">目前沒有資料。</p>
      ) : (
        groups.map((group) => (
          <div key={group.key} className="mb-5">
            {group.heading && <h3 className="mb-2 font-bold">{group.heading}</h3>}
            <ul className="card divide-y divide-line">
              {group.rows.length === 0 && <li className="p-4 text-sm text-muted">此分類尚無項目。</li>}
              {group.rows.map((item, index) => (
                <li key={item.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="break-words font-semibold">{String(item.title ?? item.name)}</p>
                    <p className="break-words text-sm text-muted">
                      {[item.category, item.type, item.featured ? '首頁精選' : '', item.level, item.evidence, item.note]
                        .filter(Boolean)
                        .join('｜')}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" className="btn-small" disabled={busy || index === 0} onClick={() => move(group.rows, index, -1)}>上移</button>
                    <button type="button" className="btn-small" disabled={busy || index === group.rows.length - 1} onClick={() => move(group.rows, index, 1)}>下移</button>
                    <button type="button" className="btn-small" onClick={() => setEditing({ id: item.id, values: { ...item } })}>編輯</button>
                    <button type="button" className="btn-small text-red-700" disabled={busy} onClick={() => remove(item)}>刪除</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
      <Notice notice={notice} />
    </section>
  );
}
