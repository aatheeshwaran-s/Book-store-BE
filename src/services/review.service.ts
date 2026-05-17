import Review from '../models/Review';

export const createReview = (data: any) => Review.create(data);

export const getReviews = () =>
  Review.find({ isDeleted: false }).populate('book user', '-password');

export const getReviewById = (id: string) =>
  Review.findOne({ _id: id, isDeleted: false }).populate('book user', '-password');

export const updateReview = (id: string, data: any) =>
  Review.findOneAndUpdate({ _id: id, isDeleted: false }, data, { new: true });

export const deleteReview = (id: string) =>
  Review.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
