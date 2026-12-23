import { prisma } from '../src/lib/prisma';
import { signToken } from '../src/utils/token';

// Adds two example users and prints a token for each. You can run it many times.
async function main(): Promise<void> {
  const users = [
    { email: 'ada@example.com', name: 'Ada', role: 'user' },
    { email: 'grace@example.com', name: 'Grace', role: 'admin' },
  ];
  for (const data of users) {
    const user = await prisma.user.upsert({ where: { email: data.email }, update: data, create: data });
    console.log(`${user.name} (${user.role}): ${signToken(user)}`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
