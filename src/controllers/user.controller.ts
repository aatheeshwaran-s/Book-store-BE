import { Request, Response, Router } from 'express';
import * as userService from '../services/user.service';
import { MESSAGES } from '../common/common';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    const user = await userService.createUser(req.body);
    return res.status(201).json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.get('/', async (req: Request, res: Response) => {
  try {
    const users = await userService.getUsers();
    return res.json(users);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const user = await userService.getUserById(req.params.id as string);
    if (!user) return res.status(404).json({ message: MESSAGES.REVIEW });
    return res.json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const user = await userService.updateUser(req.params.id as string, req.body);
    if (!user) return res.status(404).json({ message: MESSAGES.REVIEW });
    return res.json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const user = await userService.deleteUser(req.params.id as string);
    if (!user) return res.status(404).json({ message: MESSAGES.REVIEW });
    return res.json({ message: MESSAGES.DELETED });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
export default router;
