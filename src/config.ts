import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const DEV_JWT_SECRET = 'dev-only-secret-change-me';

const jwtSecret = process.env.JWT_SECRET || DEV_JWT_SECRET;
if (process.env.NODE_ENV === 'production' && jwtSecret === DEV_JWT_SECRET) {
  throw new Error('Set JWT_SECRET before you run in production');
}

export const config = {
  port: Number(process.env.PORT) || 3000,
  // SQLite keeps the whole database in one file, so there is no server to install.
  databaseUrl: process.env.DATABASE_URL || 'file:./dev.db',
  jwtSecret,
};
