import { RequestHandler } from 'express';
import { HttpError } from '../utils/http-error';
import { verifyToken } from '../utils/token';

// Lets only signed-in users through and puts them on req.user.
// The client sends the token in a header: Authorization: Bearer <token>
export const requireAuth: RequestHandler = (req, _res, next) => {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');
  const user = scheme === 'Bearer' && token ? verifyToken(token) : null;
  if (!user) {
    return next(new HttpError(401, 'Sign in to continue'));
  }
  req.user = user;
  next();
};
