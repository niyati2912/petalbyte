import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  category: { 
    type: String, 
    enum: ['SQL', 'MongoDB', 'Operating Systems', 'Java', 'Game Development', 'AI/ML', 'DSA', 'Open Source', 'Personal'], 
    default: 'Personal' 
  },
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
  deadline: { type: String, default: '' },
  dueTime: { type: String, default: '' },
  completed: { type: Boolean, default: false },
  completedAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

export const TaskModel = mongoose.models.Task || mongoose.model('Task', TaskSchema);
