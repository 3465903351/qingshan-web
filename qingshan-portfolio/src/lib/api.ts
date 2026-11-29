import { NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { z } from 'zod';
import { getAdmin } from './auth';
import { isSameOrigin } from './security';

export const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

export const fail = (error: string, status = 400) => json({ error }, status);

export class ApiError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

export async function readJson(request: Request): Promise<unknown> {
  const text = await request.text();
  if (text.length > 100_000) throw new ApiError('送出的資料過大', 413);
  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError('資料格式不正確');
  }
}

export function parse<T extends z.ZodType>(schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ApiError(Array.from(new Set(result.error.issues.map((i) => i.message))).join('；'));
  }
  return result.data;
}

export function parseId(value: string) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0 || id > 2147483647) throw new ApiError('找不到資料', 404);
  return id;
}

export async function handle(run: () => Promise<Response>) {
  try {
    return await run();
  } catch (error) {
    if (error instanceof ApiError) return fail(error.message, error.status);
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') return fail('找不到資料，可能已被刪除', 404);
      if (error.code === 'P2002') return fail('資料重複（例如 Email 已存在）', 409);
      if (error.code === 'P2003') return fail('關聯的資料不存在，請重新整理後再試', 409);
    }
    console.error(error);
    return fail('伺服器發生錯誤，請稍後再試', 500);
  }
}

type AdminContext = { id: number; email: string };

/** Every admin handler checks auth itself; middleware is only the first gate. */
export function adminRoute(run: (admin: AdminContext) => Promise<Response>, request?: Request) {
  return handle(async () => {
    const admin = await getAdmin();
    if (!admin) throw new ApiError('請先登入', 401);
    if (request && request.method !== 'GET' && !isSameOrigin(request)) throw new ApiError('來源不被允許', 403);
    return run(admin);
  });
}
