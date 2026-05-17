import { Request, Response, Router } from 'express';
import * as authService from '../services/auth.service';


const router=Router();


router.post('/register', async (req: Request, res: Response) => {
  try {
    const user = await authService.registerUser(req.body);
    return res.status(201).json(user);
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: error.message || "Internal Server Error" });
  }
});
router.post('/login', async (req: Request, res: Response) => {
  try {
    const data = await authService.loginUser(
      req.body.email,
      req.body.password
    );

    return res.json(data);
  } catch (error: any) {
    console.error(error);
    const status = error.message === 'User not found' || error.message === 'Invalid credentials' ? 401 : 500;
    return res.status(status).json({ message: error.message || "Internal Server Error" });
  }
});

export default router;



