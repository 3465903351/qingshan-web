import { z } from 'zod';
import type { Field } from './fields';

/** Only http(s): blocks javascript: and data: URLs from ever reaching an href. */
export function isHttpUrl(value: string) {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

const requiredText = (label: string, max: number) =>
  z.string({ error: `請填寫${label}` }).trim().min(1, `請填寫${label}`).max(max, `${label}最多 ${max} 字`);

const optionalText = (label: string, max: number) =>
  z.string({ error: `${label}格式不正確` }).trim().max(max, `${label}最多 ${max} 字`).default('');

function fieldSchema(field: Field): z.ZodType {
  const { label, required } = field;
  switch (field.type) {
    case 'boolean':
      return z.boolean({ error: `${label}格式不正確` }).default(false);
    case 'number':
      return z.number({ error: `${label}需為數字` }).int(`${label}需為整數`).min(0, `${label}不可小於 0`).max(100000).default(0);
    case 'category':
      return z.number({ error: `請選擇${label}` }).int().positive(`請選擇${label}`);
    case 'select':
      return z.enum(field.options as [string, ...string[]], { error: `請選擇${label}` });
    case 'url':
      return optionalText(label, 2000).refine((v) => v === '' || isHttpUrl(v), `${label}需以 http:// 或 https:// 開頭`);
    case 'email':
      return optionalText(label, 200).refine((v) => v === '' || z.email().safeParse(v).success, `${label}格式不正確`);
    case 'entries': {
      const shape: Record<string, z.ZodType> = {};
      for (const sub of field.item ?? []) {
        shape[sub.name] =
          sub.type === 'lines'
            ? z
                .array(z.string().max(500, `${sub.label}每行最多 500 字`))
                .max(20, `${sub.label}最多 20 行`)
                .default([])
                .transform((lines) => lines.map((l) => l.trim()).filter(Boolean))
            : sub.required
              ? requiredText(`${label}的${sub.label}`, 100)
              : optionalText(`${label}的${sub.label}`, 100);
      }
      return z.array(z.object(shape)).max(20, `${label}最多 20 筆`);
    }
    default:
      return required ? requiredText(label, field.max ?? 200) : optionalText(label, field.max ?? 200);
  }
}

export function schemaFor(fields: Field[]) {
  return z.object(Object.fromEntries(fields.map((f) => [f.name, fieldSchema(f)])));
}

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Email 格式不正確')),
  password: z.string().min(1, '請輸入密碼').max(200),
});

export const messageSchema = z.object({
  name: requiredText('姓名', 80),
  email: z.string({ error: '請填寫 Email' }).trim().max(200).pipe(z.email('Email 格式不正確')),
  content: requiredText('訊息內容', 3000),
});

const password = z
  .string()
  .min(10, '密碼至少 10 字元')
  .refine((v) => new TextEncoder().encode(v).length <= 72, '密碼過長（上限 72 bytes）');

export const newUserSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Email 格式不正確')),
  password,
});

export const editUserSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Email 格式不正確')),
  password: z.union([z.literal(''), password]).default(''),
});
