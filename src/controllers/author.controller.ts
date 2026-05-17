import { Request, Response, Router } from 'express';
import * as authorService from '../services/author.service';
import { MESSAGES } from '../common/common';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    const author = await authorService.createAuthor(req.body);
    return res.status(201).json(author);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get('/', async (req: Request, res: Response) => {
  try {
    const authors = await authorService.getAuthors();
    return res.json(authors);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const author = await authorService.getAuthorById(req.params.id as string);
    if (!author) return res.status(404).json({ message: MESSAGES.BOOK });
    return res.json(author);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const author = await authorService.updateAuthor(req.params.id as string, req.body);
    if (!author) return res.status(404).json({ message: MESSAGES.BOOK });
    return res.json(author);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const author = await authorService.deleteAuthor(req.params.id as string);
    if (!author) return res.status(404).json({ message: MESSAGES.BOOK });
    return res.json({ message: 'Deleted' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
export default router;
