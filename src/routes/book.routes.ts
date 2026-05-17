import bookRouter from '../controllers/book.controller';
import { protect, authorize } from '../middlewares/auth.middleware';

// Apply middleware to protected routes
bookRouter.post('/', protect, authorize('admin'));
bookRouter.put('/:id', protect, authorize('admin'));
bookRouter.delete('/:id', protect, authorize('admin'));
bookRouter.delete('/bulk/delete', protect, authorize('admin'));

export default bookRouter;
