// Forgot the password? Sets ADMIN_EMAIL's password to ADMIN_PASSWORD (creates the account if needed).
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { readAdminEnv } from './admin';

try {
  process.loadEnvFile?.('.env');
} catch {
  // Variables may already be set in the shell.
}

const db = new PrismaClient();

async function main() {
  const admin = readAdminEnv();
  if (!admin) throw new Error('請設定 ADMIN_EMAIL 與 ADMIN_PASSWORD');
  const passwordHash = await bcrypt.hash(admin.password, 12);
  await db.adminUser.upsert({
    where: { email: admin.email },
    update: { passwordHash },
    create: { email: admin.email, passwordHash },
  });
  console.log(`已重設 ${admin.email} 的密碼`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
