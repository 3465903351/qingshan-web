import bcrypt from 'bcryptjs';
import { adminRoute, ApiError, json, parse, parseId, readJson } from '@/lib/api';
import { getSession, stampOf } from '@/lib/auth';
import { db } from '@/lib/db';
import { editUserSchema } from '@/lib/validation';

type Context = { params: { id: string } };

export function PUT(request: Request, { params }: Context) {
  return adminRoute(async (admin) => {
    const id = parseId(params.id);
    const { email, password } = parse(editUserSchema, await readJson(request));
    const passwordHash = password ? await bcrypt.hash(password, 12) : undefined;
    const user = await db.adminUser.update({ where: { id }, data: { email, passwordHash } });
    // Keep the current browser signed in after changing your own password.
    if (id === admin.id && passwordHash) {
      const session = await getSession();
      session.stamp = stampOf(user.passwordHash);
      await session.save();
    }
    return json({ item: { id: user.id, email: user.email, createdAt: user.createdAt } });
  }, request);
}

export function DELETE(request: Request, { params }: Context) {
  return adminRoute(async (admin) => {
    const id = parseId(params.id);
    // You cannot delete yourself, so at least one administrator always remains.
    if (id === admin.id) throw new ApiError('無法刪除目前登入中的帳號');
    await db.adminUser.delete({ where: { id } });
    return json({ ok: true });
  }, request);
}
