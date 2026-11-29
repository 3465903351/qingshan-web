// Shared by middleware (Edge runtime) and server code: no Node-only imports here.
import type { SessionOptions } from 'iron-session';

export type SessionData = {
  userId?: number;
  /** Tail of the password hash: changing the password invalidates old cookies. */
  stamp?: string;
};

export const SESSION_TTL = 60 * 60 * 8;

export function sessionOptions(): SessionOptions {
  const password = process.env.SESSION_SECRET;
  if (!password || password.length < 32) {
    throw new Error('SESSION_SECRET must be set and at least 32 characters long');
  }
  return {
    password,
    cookieName: 'qs_admin',
    ttl: SESSION_TTL,
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    },
  };
}
