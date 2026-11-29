import { adminRoute, json } from '@/lib/api';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export function GET() {
  return adminRoute(async () =>
    json({ items: await db.message.findMany({ orderBy: { createdAt: 'desc' }, take: 500 }) }),
  );
}
