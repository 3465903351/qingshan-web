import type { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

export function readAdminEnv() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? '';
  const password = process.env.ADMIN_PASSWORD ?? '';
  if (!email || !password) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('ADMIN_EMAIL 格式不正確');
  const bytes = Buffer.byteLength(password, 'utf8');
  if (password.length < 10 || bytes > 72) throw new Error('ADMIN_PASSWORD 需至少 10 字元，且不超過 72 bytes');
  return { email, password };
}

/** Creates the first administrator only when the table is empty. */
export async function ensureAdmin(db: PrismaClient) {
  if ((await db.adminUser.count()) > 0) return;
  const admin = readAdminEnv();
  if (!admin) {
    console.warn('[bootstrap] 尚無管理員，且未設定 ADMIN_EMAIL / ADMIN_PASSWORD，無法登入後台。');
    return;
  }
  await db.adminUser.create({
    data: { email: admin.email, passwordHash: await bcrypt.hash(admin.password, 12) },
  });
  console.log(`[bootstrap] 已建立管理員：${admin.email}`);
}
