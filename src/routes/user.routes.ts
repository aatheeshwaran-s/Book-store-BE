import userRouter from '../controllers/user.controller';
import { protect, authorize } from '../middlewares/auth.middleware';

// All user routes require admin access
userRouter.post('/', protect, authorize('admin'));
userRouter.get('/', protect, authorize('admin'));
userRouter.get('/:id', protect, authorize('admin'));
userRouter.put('/:id', protect, authorize('admin'));
userRouter.delete('/:id', protect, authorize('admin'));

export default userRouter;
