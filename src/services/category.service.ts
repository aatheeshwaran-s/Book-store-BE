import Category from '../models/Category';

export const createCategory = (data: any) => Category.create(data);
export const getCategories = () => Category.find({ isDeleted: false });
export const getCategoryById = (id: string) =>
    Category.findOne({ _id: id, isDeleted: false });
export const updateCategory = (id: string, data: any) =>
  Category.findOneAndUpdate({ _id: id, isDeleted: false }, data, { new: true });
export const deleteCategory = (id: string) =>
  Category.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
