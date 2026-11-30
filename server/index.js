import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import apiRoutes from './routes/api.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(cors());
app.use(express.json());

// Mount API routes
app.use('/api', apiRoutes);

// MongoDB Atlas connection (optional)
if (MONGODB_URI && MONGODB_URI.trim().length > 0) {
  console.log('[Purrfect Server] Attempting to connect to MongoDB Atlas...');
  mongoose
    .connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    })
    .then(() => {
      console.log('🌸 [Purrfect Server] Successfully connected to MongoDB Atlas!');
    })
    .catch((err) => {
      console.warn('🌿 [Purrfect Server] MongoDB connection failed. Falling back to local file storage.');
      console.warn(`   Reason: ${err.message}`);
    });
} else {
  console.log('🌿 [Purrfect Server] Running in offline local storage mode (server/data/store.json).');
}

app.listen(PORT, () => {
  console.log(`🍵 [Purrfect Server] Cottagecore backend listening on http://localhost:${PORT}`);
});
