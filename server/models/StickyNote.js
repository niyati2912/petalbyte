import mongoose from 'mongoose';

const StickyNoteSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  content: { type: String, default: '' },
  color: { 
    type: String, 
    enum: ['lavender', 'blush', 'cream', 'sage', 'butter', 'peach'], 
    default: 'lavender' 
  },
  pinned: { type: Boolean, default: false },
  x: { type: Number, default: 0 },
  y: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now },
});

export const StickyNoteModel = mongoose.models.StickyNote || mongoose.model('StickyNote', StickyNoteSchema);
