import { adminRoute, ApiError, json, parse, readJson } from '@/lib/api';
import { isResource, RESOURCES } from '@/lib/fields';
import { delegateFor, listResource } from '@/lib/resources';
import { schemaFor } from '@/lib/validation';

type Context = { params: { resource: string } };

function resourceOf(value: string) {
  if (!isResource(value)) throw new ApiError('找不到資料', 404);
  return value;
}

export function GET(_request: Request, { params }: Context) {
  return adminRoute(async () => json({ items: await listResource(resourceOf(params.resource)) }));
}

export function POST(request: Request, { params }: Context) {
  return adminRoute(async () => {
    const name = resourceOf(params.resource);
    const data = parse(schemaFor(RESOURCES[name].fields), await readJson(request));
    return json({ item: await delegateFor(name).create({ data }) }, 201);
  }, request);
}
