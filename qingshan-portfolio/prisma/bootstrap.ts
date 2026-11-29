// Runs before `next start`: seeds first-time content and the first admin.
import { PrismaClient } from '@prisma/client';
import { ensureAdmin } from './admin';
import { seedContent } from './seed-data';

try {
  process.loadEnvFile?.('.env');
} catch {
  // No .env file (for example on Render): variables come from the environment.
}

async function main() {
  if ((process.env.SESSION_SECRET?.length ?? 0) < 32) {
    throw new Error('SESSION_SECRET 未設定或少於 32 字元');
  }
  const db = new PrismaClient();
  try {
    if (await seedContent(db)) console.log('[bootstrap] 已寫入初始內容');
    await ensureAdmin(db);
  } finally {
    await db.$disconnect();
  }
}

main().catch((error) => {
  console.error('[bootstrap] 失敗：', error);
  process.exit(1);
});
