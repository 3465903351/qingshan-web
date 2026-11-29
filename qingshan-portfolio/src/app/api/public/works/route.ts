import { handle, json } from '@/lib/api';
import { getWorks, isWorkCategory } from '@/lib/data';

export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  return handle(async () => {
    const category = new URL(request.url).searchParams.get('category');
    if (category && !isWorkCategory(category)) return json({ works: [] });
    return json({ works: await getWorks(category ?? undefined) });
  });
}
