import User from '../models/User';
import bcrypt from 'bcryptjs';

export const createUser = async (data: any) => {
  const hashed = await bcrypt.hash(data.password, 10);
  const user = await User.create({ ...data, password: hashed });
  return User.findById(user._id).select('-password');
};

export const getUsers = () => User.find().select('-password');

export const getUserById = (id: string) => User.findById(id).select('-password');

export const updateUser = async (id: string, data: any) => {
  const updateData = { ...data };
  if (updateData.password) {
    updateData.password = await bcrypt.hash(updateData.password, 10);
  }
  return User.findByIdAndUpdate(id, updateData, { new: true }).select('-password');
};

export const deleteUser = (id: string) => User.findByIdAndDelete(id);
