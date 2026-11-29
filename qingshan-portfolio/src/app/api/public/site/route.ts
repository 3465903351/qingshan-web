import { handle, json } from '@/lib/api';
import { getAbout, getContactInfo, getSiteConfig } from '@/lib/data';

export const dynamic = 'force-dynamic';

export function GET() {
  return handle(async () => {
    const [config, about, contact] = await Promise.all([getSiteConfig(), getAbout(), getContactInfo()]);
    return json({ config, about, contact });
  });
}
