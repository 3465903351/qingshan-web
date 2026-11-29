import { ApiError, handle, json } from '@/lib/api';
import { getSession } from '@/lib/auth';
import { isSameOrigin } from '@/lib/security';

export function POST(request: Request) {
  return handle(async () => {
    if (!isSameOrigin(request)) throw new ApiError('來源不被允許', 403);
    const session = await getSession();
    session.destroy();
    return json({ ok: true });
  });
}
