import assert from 'node:assert/strict';
import { PrismaService } from '../dist/prisma.service.js';

const prisma = new PrismaService();

try {
  const rows = await prisma.$queryRaw`
    SELECT migration_name FROM "_prisma_migrations"
    WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL
  `;
  assert.ok(
    rows.some(({ migration_name }) => migration_name === '20261215000000_foundation'),
    'The foundation migration must be present in the PostgreSQL migration ledger',
  );
  console.log('Prisma connected and found the applied foundation migration');
} finally {
  await prisma.onModuleDestroy();
}
