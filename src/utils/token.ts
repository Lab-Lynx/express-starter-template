import jwt from 'jsonwebtoken';
import { config } from '../config';

export interface TokenUser {
  id: string;
  role: string;
}

// Creates a token that says who the user is. It works for one hour.
export function signToken(user: TokenUser): string {
  return jwt.sign({ role: user.role }, config.jwtSecret, {
    subject: user.id,
    expiresIn: '1h',
    algorithm: 'HS256',
  });
}

// Returns the user in the token, or null if the token is wrong or too old.
export function verifyToken(token: string): TokenUser | null {
  try {
    const payload = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] });
    if (typeof payload === 'string' || !payload.sub || typeof payload.role !== 'string') return null;
    return { id: payload.sub, role: payload.role };
  } catch {
    return null;
  }
}
