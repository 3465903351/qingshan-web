import { Users } from '@/components/admin/Users';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function Page() {
  await requireAdmin();
  return <Users />;
}
