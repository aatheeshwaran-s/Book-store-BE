import dotenv from 'dotenv';
import connectDB from './connection/db';
import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.routes';
import authorRoutes from './routes/author.routes';
import bookRoutes from './routes/book.routes';
import categoryRoutes from './routes/category.routes';
import userRoutes from './routes/user.routes';
import reviewRoutes from './routes/review.routes';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reviews', reviewRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});
