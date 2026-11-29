import { adminRoute, ApiError, json, parse, parseId, readJson } from '@/lib/api';
import { isResource, RESOURCES } from '@/lib/fields';
import { delegateFor } from '@/lib/resources';
import { schemaFor } from '@/lib/validation';

type Context = { params: { resource: string; id: string } };

function resourceOf(value: string) {
  if (!isResource(value)) throw new ApiError('找不到資料', 404);
  return value;
}

export function PUT(request: Request, { params }: Context) {
  return adminRoute(async () => {
    const name = resourceOf(params.resource);
    const id = parseId(params.id);
    const data = parse(schemaFor(RESOURCES[name].fields), await readJson(request));
    return json({ item: await delegateFor(name).update({ where: { id }, data }) });
  }, request);
}

export function DELETE(request: Request, { params }: Context) {
  return adminRoute(async () => {
    const name = resourceOf(params.resource);
    await delegateFor(name).delete({ where: { id: parseId(params.id) } });
    return json({ ok: true });
  }, request);
}
