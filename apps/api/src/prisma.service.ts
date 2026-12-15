import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';
import { getDatabaseUrl } from './config/database-url';
import { assertLiveTransactionsDisabled } from './config/live-transactions';
import { PrismaClient } from './generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor() {
    assertLiveTransactionsDisabled(process.env.LIVE_TRANSACTIONS_ENABLED);
    const connectionString = getDatabaseUrl(process.env.DATABASE_URL);

    super({ adapter: new PrismaPg({ connectionString }) });
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
