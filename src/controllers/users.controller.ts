import { Request, Response } from 'express';
import * as usersService from '../services/users.service';

export async function me(req: Request, res: Response): Promise<void> {
  const { id, email, name, role } = await usersService.getUser(req.user!.id);
  res.json({ id, email, name, role });
}
