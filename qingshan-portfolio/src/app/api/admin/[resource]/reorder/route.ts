import { z } from 'zod';
import { adminRoute, ApiError, json, parse, readJson } from '@/lib/api';
import { isResource } from '@/lib/fields';
import { reorderResource } from '@/lib/resources';

const schema = z.object({ ids: z.array(z.number().int().positive()).min(1).max(500) });

export function POST(request: Request, { params }: { params: { resource: string } }) {
  return adminRoute(async () => {
    if (!isResource(params.resource)) throw new ApiError('找不到資料', 404);
    const { ids } = parse(schema, await readJson(request));
    await reorderResource(params.resource, ids);
    return json({ ok: true });
  }, request);
}
