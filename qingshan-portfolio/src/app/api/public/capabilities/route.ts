import { handle, json } from '@/lib/api';
import { getCapabilities, getCertifications } from '@/lib/data';

export const dynamic = 'force-dynamic';

export function GET() {
  return handle(async () => {
    const [categories, certifications] = await Promise.all([getCapabilities(), getCertifications()]);
    return json({ categories, certifications });
  });
}
