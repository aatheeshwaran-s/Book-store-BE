import { Request, Response, Router } from 'express';
import * as categoryService from '../services/category.service';
import { MESSAGES } from '../common/common';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    const category = await categoryService.createCategory(req.body);
    return res.status(201).json(category);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get('/', async (req: Request, res: Response) => {
  try {
    const categories = await categoryService.getCategories();
    return res.json(categories);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const category = await categoryService.getCategoryById(req.params.id as string);
    if (!category) return res.status(404).json({ message: MESSAGES.CATEGORY });
    return res.json(category);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.put('/:id', async (req: Request, res: Response) => {
  try {
    const category = await categoryService.updateCategory(req.params.id as string, req.body);
    if (!category) return res.status(404).json({ message: MESSAGES.CATEGORY });
    return res.json(category);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const category = await categoryService.deleteCategory(req.params.id as string);
    if (!category) return res.status(404).json({ message: MESSAGES.CATEGORY });
    return res.json({ message: 'Deleted' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
