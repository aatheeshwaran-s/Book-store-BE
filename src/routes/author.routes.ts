import authorRouter from '../controllers/author.controller';
import { protect, authorize } from '../middlewares/auth.middleware';

// Apply middleware to protected routes
authorRouter.post('/', protect, authorize('admin'));
authorRouter.put('/:id', protect, authorize('admin'));
authorRouter.delete('/:id', protect, authorize('admin'));

export default authorRouter;
