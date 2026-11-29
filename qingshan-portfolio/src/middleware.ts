import { NextResponse, type NextRequest } from 'next/server';
import { unsealData } from 'iron-session';
import { sessionOptions, type SessionData } from '@/lib/session-config';

export async function middleware(request: NextRequest) {
  const options = sessionOptions();
  const cookie = request.cookies.get(options.cookieName)?.value;
  let userId: number | undefined;
  if (cookie) {
    try {
      const data = await unsealData<SessionData>(cookie, { password: options.password, ttl: options.ttl });
      userId = data.userId;
    } catch {
      userId = undefined;
    }
  }
  if (userId) return NextResponse.next();

  if (request.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.json({ error: '請先登入' }, { status: 401 });
  }
  const url = request.nextUrl.clone();
  url.pathname = '/login';
  url.search = '';
  return NextResponse.redirect(url);
}

export const config = { matcher: ['/admin/:path*', '/api/admin/:path*'] };
