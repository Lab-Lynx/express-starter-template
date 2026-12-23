import { execSync } from 'child_process';
import { rmSync } from 'fs';

// Runs once before all tests: a new, empty database with the current tables.
export default function setup(): void {
  rmSync('test.db', { force: true });
  execSync('npx prisma migrate deploy', {
    env: { ...process.env, DATABASE_URL: 'file:./test.db' },
    stdio: ['ignore', 'ignore', 'inherit'],
  });
}
