import { z } from 'zod';
import { adminRoute, json, parse, parseId, readJson } from '@/lib/api';
import { db } from '@/lib/db';

type Context = { params: { id: string } };

const schema = z.object({ read: z.boolean() });

export function PATCH(request: Request, { params }: Context) {
  return adminRoute(async () => {
    const id = parseId(params.id);
    const data = parse(schema, await readJson(request));
    return json({ item: await db.message.update({ where: { id }, data }) });
  }, request);
}

export function DELETE(request: Request, { params }: Context) {
  return adminRoute(async () => {
    await db.message.delete({ where: { id: parseId(params.id) } });
    return json({ ok: true });
  }, request);
}
