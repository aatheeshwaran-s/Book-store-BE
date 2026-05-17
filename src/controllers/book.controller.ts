import { Request, Response, Router } from 'express';
import * as bookService from '../services/book.service';
import { MESSAGES } from '../common/common';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    const book = await bookService.createBook(req.body);
    return res.json(book);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get('/', async (req: Request, res: Response) => {
  try {
    const books = await bookService.getBooks();
    return res.json(books);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const book = await bookService.getBookById(req.params.id as string);
    if (!book) return res.status(404).json({ message: MESSAGES.BOOK });
    return res.json(book);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.put('/:id', async (req: Request, res: Response) => {
  try {
    const book = await bookService.updateBook(req.params.id as string, req.body);
    if (!book) return res.status(404).json({ message: MESSAGES.BOOK });
    return res.json(book);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const book = await bookService.softDeleteBook(req.params.id as string);
    if (!book) return res.status(404).json({ message: MESSAGES.BOOK });
    return res.json({ message: MESSAGES.BOOK });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.delete('/bulk/delete', async (req: Request, res: Response) => {
  try {
    await bookService.bulkDelete(req.body.ids);
    return res.json({ message: MESSAGES.BOOK });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
