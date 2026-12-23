import type { TokenUser } from '../utils/token';

// Adds req.user to Express. requireAuth sets it.
declare global {
  namespace Express {
    interface Request {
      user?: TokenUser;
    }
  }
}
