import bcrypt from 'bcryptjs';
import { adminRoute, json, parse, readJson } from '@/lib/api';
import { db } from '@/lib/db';
import { newUserSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

const select = { id: true, email: true, createdAt: true } as const;

export function GET() {
  return adminRoute(async (admin) =>
    json({ items: await db.adminUser.findMany({ select, orderBy: { id: 'asc' } }), currentId: admin.id }),
  );
}

export function POST(request: Request) {
  return adminRoute(async () => {
    const { email, password } = parse(newUserSchema, await readJson(request));
    const item = await db.adminUser.create({ data: { email, passwordHash: await bcrypt.hash(password, 12) }, select });
    return json({ item }, 201);
  }, request);
}
