import Author from '../models/Author';

export const createAuthor = (data: any) => Author.create(data);

export const getAuthors = () => Author.find({ isDeleted: false });
export const getAuthorById = (id: string) =>
  Author.findOne({ _id: id, isDeleted: false });
export const updateAuthor = (id: string, data: any) =>
  Author.findOneAndUpdate({ _id: id, isDeleted: false }, data, { new: true });
export const deleteAuthor = (id: string) =>
  Author.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
