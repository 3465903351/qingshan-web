import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getIronSession } from 'iron-session';
import { db } from './db';
import { sessionOptions, type SessionData } from './session-config';

export function getSession() {
  return getIronSession<SessionData>(cookies(), sessionOptions());
}

export const stampOf = (passwordHash: string) => passwordHash.slice(-16);

/** Verifies the cookie against the database, so deleted accounts lose access immediately. */
export const getAdmin = cache(async () => {
  const session = await getSession();
  if (!session.userId) return null;
  const user = await db.adminUser.findUnique({ where: { id: session.userId } });
  if (!user || stampOf(user.passwordHash) !== session.stamp) return null;
  return { id: user.id, email: user.email };
});

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect('/login');
  return admin;
}
