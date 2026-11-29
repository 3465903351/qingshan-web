import { ApiError, handle, json, parse, readJson } from '@/lib/api';
import { db } from '@/lib/db';
import { clientIp, isLimited, recordHit } from '@/lib/rate-limit';
import { isSameOrigin } from '@/lib/security';
import { messageSchema } from '@/lib/validation';

export function POST(request: Request) {
  return handle(async () => {
    if (!isSameOrigin(request)) throw new ApiError('來源不被允許', 403);
    const body = await readJson(request);
    // Honeypot: real visitors never see or fill this field.
    if ((body as { company?: unknown } | null)?.company) return json({ ok: true }, 201);
    const data = parse(messageSchema, body);
    const key = `contact:${clientIp(request)}`;
    if (isLimited(key, 5) || isLimited('contact:all', 60)) {
      throw new ApiError('送出次數過多，請稍後再試', 429);
    }
    recordHit(key, 10 * 60 * 1000);
    recordHit('contact:all', 60 * 60 * 1000);
    await db.message.create({ data });
    return json({ ok: true }, 201);
  });
}
