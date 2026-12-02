import mongoose from 'mongoose';

const CompanionSchema = new mongoose.Schema({
  activeCompanion: { 
    type: String, 
    enum: ['cat1', 'bananacat', 'capybara', 'duck'], 
    default: 'cat1' 
  },
  mood: { 
    type: String, 
    enum: ['idle', 'happy', 'sleepy', 'reminder', 'celebration', 'urgent'], 
    default: 'happy' 
  },
  name: { type: String, default: 'Mochi' },
  customName: { type: String, default: 'Mochi' },
  threatLevel: { type: Number, default: 0 },
  scale: { type: Number, default: 1, min: 0.5, max: 2 },
  lastTaskCompletedAt: { type: Date, default: Date.now },
});

export const CompanionModel = mongoose.models.Companion || mongoose.model('Companion', CompanionSchema);
