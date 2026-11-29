'use client';

import { useEffect, useState } from 'react';
import { SINGLETONS, type SingletonName } from '@/lib/fields';
import { api } from './api';
import { emptyValues, FieldInput, type Values } from './FieldInput';
import { Notice } from './Notice';
import { useNotice } from './useNotice';

export function SingletonForm({ name }: { name: SingletonName }) {
  const { title, fields } = SINGLETONS[name];
  const [values, setValues] = useState<Values | null>(null);
  const [busy, setBusy] = useState(false);
  const { notice, success, failure } = useNotice();
  const url = `/api/admin/settings/${name}`;

  useEffect(() => {
    api<{ item: Values | null }>(url)
      .then(({ item }) => setValues({ ...emptyValues(fields), ...item }))
      .catch(failure);
  }, [url, fields, failure]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      const { item } = await api<{ item: Values }>(url, 'PUT', values);
      setValues(item);
      success('已儲存，公開網站重新整理後即可看到。');
    } catch (error) {
      failure(error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h1 className="h2 mb-6">{title}</h1>
      {values ? (
        <form onSubmit={submit} className="card space-y-5 p-5 sm:p-7">
          {fields.map((field) => (
            <FieldInput
              key={field.name}
              idPrefix={name}
              field={field}
              value={values[field.name]}
              onChange={(value) => setValues((current) => ({ ...current, [field.name]: value }))}
            />
          ))}
          <button type="submit" disabled={busy} className="btn-primary">{busy ? '儲存中…' : '儲存變更'}</button>
        </form>
      ) : (
        <p className="text-muted">載入中…</p>
      )}
      <Notice notice={notice} />
    </>
  );
}
