import mongoose from 'mongoose';

const CheckpointSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  done: { type: Boolean, default: false },
});

const GoalSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  category: { type: String, default: 'General' },
  targetDate: { type: String, default: '' },
  progress: { type: Number, default: 0, min: 0, max: 100 },
  notes: { type: String, default: '' },
  checkpoints: [CheckpointSchema],
  createdAt: { type: Date, default: Date.now },
});

export const GoalModel = mongoose.models.Goal || mongoose.model('Goal', GoalSchema);
