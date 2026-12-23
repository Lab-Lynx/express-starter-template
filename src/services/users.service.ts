import type { User } from '../generated/prisma/client';
import { prisma } from '../lib/prisma';
import { HttpError } from '../utils/http-error';

export async function getUser(id: string): Promise<User> {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    throw new HttpError(404, 'User not found');
  }
  return user;
}
