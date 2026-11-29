import { SkillsAdmin } from '@/components/admin/SkillsAdmin';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function Page() {
  await requireAdmin();
  return <SkillsAdmin />;
}
