import mongoose from 'mongoose';

const GardenSchema = new mongoose.Schema({
  mode: { type: String, enum: ['sunny', 'rainy', 'auto'], default: 'sunny' },
  level: { type: Number, default: 1 },
  bloomedFlowers: { type: Number, default: 5 },
  unlockedItems: { type: [String], default: ['daisies', 'butterflies'] },
  firefliesEnabled: { type: Boolean, default: true },
});

export const GardenModel = mongoose.models.Garden || mongoose.model('Garden', GardenSchema);
