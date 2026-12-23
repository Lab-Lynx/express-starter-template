import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { config } from '../config';
import { PrismaClient } from '../generated/prisma/client';

// One shared database client for the whole app. Use it in services, not in controllers.
export const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: config.databaseUrl }),
});
