import { ResourceManager } from '@/components/admin/ResourceManager';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function Page() {
  await requireAdmin();
  return <ResourceManager resource="certifications" />;
}
