import { adminRoute, ApiError, json, parse, readJson } from '@/lib/api';
import { isSingleton, SINGLETONS } from '@/lib/fields';
import { getSingleton, saveSingleton } from '@/lib/resources';
import { schemaFor } from '@/lib/validation';

type Context = { params: { name: string } };

function nameOf(value: string) {
  if (!isSingleton(value)) throw new ApiError('找不到資料', 404);
  return value;
}

export function GET(_request: Request, { params }: Context) {
  return adminRoute(async () => json({ item: await getSingleton(nameOf(params.name)) }));
}

export function PUT(request: Request, { params }: Context) {
  return adminRoute(async () => {
    const name = nameOf(params.name);
    const data = parse(schemaFor(SINGLETONS[name].fields), await readJson(request));
    return json({ item: await saveSingleton(name, data) });
  }, request);
}
