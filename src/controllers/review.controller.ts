import { Request, Response, Router } from 'express';
import * as reviewService from '../services/review.service';
import { MESSAGES } from '../common/common';

const router = Router();

router.post('/', async (req: any, res: Response) => {
  try {
    const review = await reviewService.createReview({
      ...req.body,
      user: req.user.id
    });
    return res.status(201).json(review);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.get('/', async (req: Request, res: Response) => {
  try {
    const reviews = await reviewService.getReviews();
    return res.json(reviews);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const review = await reviewService.getReviewById(req.params.id as string);
    if (!review) return res.status(404).json({ message: MESSAGES.REVIEW });
    return res.json(review);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const review = await reviewService.updateReview(req.params.id as string, req.body);
    if (!review) return res.status(404).json({ message: MESSAGES.REVIEW });
    return res.json(review);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const review = await reviewService.deleteReview(req.params.id as string);
    if (!review) return res.status(404).json({ message: MESSAGES.REVIEW });
    return res.json({ message: MESSAGES.DELETED });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
