import { Router } from 'express';
import * as notesController from '../controllers/notes.controller';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../utils/async-handler';
import { createNoteSchema, updateNoteSchema } from '../validators/notes.validator';

const router = Router();

router.get('/', asyncHandler(notesController.list));
router.get('/:id', asyncHandler(notesController.getOne));
router.post('/', validate(createNoteSchema), asyncHandler(notesController.create));
router.patch('/:id', validate(updateNoteSchema), asyncHandler(notesController.update));
router.delete('/:id', asyncHandler(notesController.remove));

export default router;
