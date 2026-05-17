import Book from '../models/Book';

export const createBook = (data: any) => Book.create(data);

export const getBooks = () =>
  Book.find({ isDeleted: false }).populate('author category');
export const getBookById = (id: string) =>
  Book.findOne({ _id: id, isDeleted: false }).populate('author category');
export const updateBook = (id: string, data: any) =>
  Book.findOneAndUpdate({ _id: id, isDeleted: false }, data, { new: true });
export const softDeleteBook = (id: string) =>
  Book.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
export const bulkDelete = (ids: string[]) =>
  Book.updateMany({ _id: { $in: ids } }, { isDeleted: true });
