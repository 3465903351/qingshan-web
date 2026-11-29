'use client';

import type { Field } from '@/lib/fields';

export type Values = Record<string, unknown>;
export type CategoryOption = { id: number; name: string };

export function emptyValues(fields: Field[]): Values {
  return Object.fromEntries(
    fields.map((f) => [
      f.name,
      f.type === 'boolean' ? false : f.type === 'number' ? 0 : f.type === 'entries' ? [] : f.type === 'select' ? f.options![0] : '',
    ]),
  );
}

type Props = {
  field: Field;
  value: unknown;
  onChange: (value: unknown) => void;
  idPrefix: string;
  categories?: CategoryOption[];
};

export function FieldInput({ field, value, onChange, idPrefix, categories = [] }: Props) {
  const id = `${idPrefix}-${field.name}`;

  if (field.type === 'entries') {
    return <EntriesInput field={field} value={(value as Values[]) ?? []} onChange={onChange} idPrefix={id} />;
  }

  if (field.type === 'boolean') {
    return (
      <label className="flex items-center gap-3 text-sm font-semibold">
        <input type="checkbox" className="h-5 w-5 accent-pine" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
        {field.label}
      </label>
    );
  }

  const common = { id, className: 'input', required: field.required };
  const text = String(value ?? '');

  return (
    <div>
      <label htmlFor={id} className="label">
        {field.label}
        {field.required && <span className="text-red-700"> *</span>}
      </label>
      {field.type === 'textarea' ? (
        <textarea {...common} rows={5} maxLength={field.max} value={text} onChange={(e) => onChange(e.target.value)} />
      ) : field.type === 'select' ? (
        <select {...common} value={text} onChange={(e) => onChange(e.target.value)}>
          {field.options!.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : field.type === 'category' ? (
        <select {...common} value={text} onChange={(e) => onChange(Number(e.target.value))}>
          <option value="">請選擇分類</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      ) : field.type === 'number' ? (
        <input {...common} type="number" min={0} step={1} value={text} onChange={(e) => onChange(Number(e.target.value))} />
      ) : (
        <input
          {...common}
          type={field.type === 'url' || field.type === 'email' ? field.type : 'text'}
          maxLength={field.max}
          placeholder={field.type === 'url' ? 'https://' : undefined}
          value={text}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {field.help && <p className="mt-1 text-sm text-muted">{field.help}</p>}
    </div>
  );
}

function EntriesInput({ field, value, onChange, idPrefix }: { field: Field; value: Values[]; onChange: (v: Values[]) => void; idPrefix: string }) {
  const update = (index: number, key: string, next: unknown) =>
    onChange(value.map((entry, i) => (i === index ? { ...entry, [key]: next } : entry)));

  const move = (index: number, step: number) => {
    const next = [...value];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    onChange(next);
  };

  const add = () =>
    onChange([...value, Object.fromEntries(field.item!.map((s) => [s.name, s.type === 'lines' ? [] : '']))]);

  return (
    <fieldset className="space-y-4">
      <legend className="mb-2 text-lg font-bold">{field.label}</legend>
      {value.map((entry, index) => (
        <div key={index} className="space-y-3 rounded-xl border border-line bg-mist p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold">{field.label} {index + 1}</span>
            <span className="flex gap-2">
              <button type="button" className="btn-small" disabled={index === 0} onClick={() => move(index, -1)}>上移</button>
              <button type="button" className="btn-small" disabled={index === value.length - 1} onClick={() => move(index, 1)}>下移</button>
              <button
                type="button"
                className="btn-small text-red-700"
                onClick={() => window.confirm('確定刪除這一筆？（按下儲存後生效）') && onChange(value.filter((_, i) => i !== index))}
              >
                刪除
              </button>
            </span>
          </div>
          {field.item!.map((sub) => {
            const id = `${idPrefix}-${index}-${sub.name}`;
            return (
              <div key={sub.name}>
                <label htmlFor={id} className="label">{sub.label}</label>
                {sub.type === 'lines' ? (
                  <textarea
                    id={id}
                    rows={4}
                    className="input"
                    value={((entry[sub.name] as string[]) ?? []).join('\n')}
                    onChange={(e) => update(index, sub.name, e.target.value.split('\n'))}
                  />
                ) : (
                  <input
                    id={id}
                    className="input"
                    maxLength={100}
                    required={sub.required}
                    value={String(entry[sub.name] ?? '')}
                    onChange={(e) => update(index, sub.name, e.target.value)}
                  />
                )}
              </div>
            );
          })}
        </div>
      ))}
      <button type="button" className="btn-small" onClick={add}>＋ 新增{field.label}</button>
    </fieldset>
  );
}
