import type { Note } from '../generated/prisma/client';
import { prisma } from '../lib/prisma';
import { HttpError } from '../utils/http-error';
import type { CreateNoteInput, UpdateNoteInput } from '../validators/notes.validator';

export function listNotes(): Promise<Note[]> {
  return prisma.note.findMany({ orderBy: { createdAt: 'asc' } });
}

export async function getNote(id: string): Promise<Note> {
  const note = await prisma.note.findUnique({ where: { id } });
  if (!note) {
    throw new HttpError(404, 'Note not found');
  }
  return note;
}

export function createNote(input: CreateNoteInput): Promise<Note> {
  return prisma.note.create({ data: input });
}

export async function updateNote(id: string, input: UpdateNoteInput): Promise<Note> {
  await getNote(id); // throws 404 if it does not exist
  return prisma.note.update({ where: { id }, data: input });
}

export async function deleteNote(id: string): Promise<void> {
  await getNote(id); // throws 404 if it does not exist
  await prisma.note.delete({ where: { id } });
}
