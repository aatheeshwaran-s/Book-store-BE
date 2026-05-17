import reviewRouter from '../controllers/review.controller';
import { protect, authorize } from '../middlewares/auth.middleware';

// Protect review routes
reviewRouter.post('/', protect);
reviewRouter.put('/:id', protect);
reviewRouter.delete('/:id', protect, authorize('admin'));

export default reviewRouter;
