import bcrypt from 'bcryptjs';
import { ApiError, handle, json, parse, readJson } from '@/lib/api';
import { getSession, stampOf } from '@/lib/auth';
import { db } from '@/lib/db';
import { clearHits, clientIp, isLimited, recordHit } from '@/lib/rate-limit';
import { isSameOrigin } from '@/lib/security';
import { loginSchema } from '@/lib/validation';

const WINDOW = 15 * 60 * 1000;
// Compared when the account does not exist, so timing does not reveal which emails are valid.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);

export function POST(request: Request) {
  return handle(async () => {
    if (!isSameOrigin(request)) throw new ApiError('來源不被允許', 403);
    const { email, password } = parse(loginSchema, await readJson(request));
    const ipKey = `login:${clientIp(request)}:${email}`;
    const emailKey = `login:${email}`;
    if (isLimited(ipKey, 5) || isLimited(emailKey, 30)) {
      throw new ApiError('嘗試次數過多，請 15 分鐘後再試', 429);
    }
    // Count before the slow comparison so parallel requests cannot slip through.
    recordHit(ipKey, WINDOW);
    recordHit(emailKey, WINDOW);

    const user = await db.adminUser.findUnique({ where: { email } });
    const ok = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
    if (!user || !ok) throw new ApiError('Email 或密碼錯誤', 401);

    clearHits(ipKey);
    clearHits(emailKey);
    const session = await getSession();
    session.userId = user.id;
    session.stamp = stampOf(user.passwordHash);
    await session.save();
    return json({ ok: true });
  });
}
