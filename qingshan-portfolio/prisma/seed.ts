import { PrismaClient } from '@prisma/client';
import { ensureAdmin } from './admin';
import { seedContent } from './seed-data';

const db = new PrismaClient();

async function main() {
  console.log((await seedContent(db)) ? '已寫入初始內容' : '內容已存在，未覆蓋');
  await ensureAdmin(db);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
