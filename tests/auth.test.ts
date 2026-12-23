import jwt from 'jsonwebtoken';
import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { app } from '../src/app';
import { prisma } from '../src/lib/prisma';
import { signToken } from '../src/utils/token';

beforeEach(async () => {
  await prisma.user.deleteMany();
});

const getMe = (authorization?: string) => {
  const call = request(app).get('/api/users/me');
  return authorization ? call.set('Authorization', authorization) : call;
};

describe('requireAuth', () => {
  it('returns the signed-in user', async () => {
    const user = await prisma.user.create({ data: { email: 'ada@example.com', name: 'Ada' } });
    const res = await getMe(`Bearer ${signToken(user)}`);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: user.id, email: 'ada@example.com', name: 'Ada', role: 'user' });
  });

  it.each([
    ['no token', undefined],
    ['a broken token', 'Bearer nope'],
    ['a token with another scheme', `Basic ${signToken({ id: '1', role: 'user' })}`],
    ['a token signed with another secret', `Bearer ${jwt.sign({ role: 'admin' }, 'other', { subject: '1' })}`],
    [
      'an old token',
      `Bearer ${jwt.sign({ role: 'user' }, 'test-secret', { subject: '1', expiresIn: -1 })}`,
    ],
  ])('answers 401 for %s', async (_name, header) => {
    const res = await getMe(header);
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'Sign in to continue' });
  });
});
