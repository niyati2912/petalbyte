import mongoose from 'mongoose';

const ProgressSchema = new mongoose.Schema({
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  streak: { type: Number, default: 1 },
  studyHoursToday: { type: Number, default: 0 },
  totalStudyHours: { type: Number, default: 0 },
  weeklyStudyHours: { type: [Number], default: [0, 0, 0, 0, 0, 0, 0] },
  categoryProgress: { type: Map, of: Number, default: {} },
  updatedAt: { type: Date, default: Date.now },
});

export const ProgressModel = mongoose.models.Progress || mongoose.model('Progress', ProgressSchema);
