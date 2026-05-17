import categoryRouter from '../controllers/category.controller';
import { protect, authorize } from '../middlewares/auth.middleware';

// Protect admin routes
categoryRouter.post('/', protect, authorize('admin'));
categoryRouter.put('/:id', protect, authorize('admin'));
categoryRouter.delete('/:id', protect, authorize('admin'));

export default categoryRouter;
