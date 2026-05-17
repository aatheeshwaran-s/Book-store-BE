import mongoose from 'mongoose';

const authorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    bio: String,
    isDeleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Author', authorSchema);
