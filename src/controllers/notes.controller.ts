import { Request, Response } from 'express';
import * as notesService from '../services/notes.service';
import type { CreateNoteInput, UpdateNoteInput } from '../validators/notes.validator';

export async function list(_req: Request, res: Response): Promise<void> {
  res.json(await notesService.listNotes());
}

export async function getOne(req: Request, res: Response): Promise<void> {
  res.json(await notesService.getNote(req.params.id));
}

export async function create(req: Request, res: Response): Promise<void> {
  const note = await notesService.createNote(req.body as CreateNoteInput);
  res.status(201).json(note);
}

export async function update(req: Request, res: Response): Promise<void> {
  res.json(await notesService.updateNote(req.params.id, req.body as UpdateNoteInput));
}

export async function remove(req: Request, res: Response): Promise<void> {
  await notesService.deleteNote(req.params.id);
  res.status(204).send();
}
