import express from 'express';
import { storageAdapter } from '../config/storageAdapter.js';
import mongoose from 'mongoose';

const router = express.Router();

const isMongoConnected = () => mongoose.connection.readyState === 1;

// Health & Status
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    storage: isMongoConnected() ? 'mongodb' : 'local_file',
    mongoConnected: isMongoConnected(),
    timestamp: new Date().toISOString(),
  });
});

// =================== TASKS ===================
router.get('/tasks', (req, res) => {
  try {
    const tasks = storageAdapter.getTasks();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/tasks', (req, res) => {
  try {
    const { title, description, category, priority, deadline, dueTime } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'Task title is required' });
    }
    const newTask = {
      id: 'task-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      title,
      description: description || '',
      category: category || 'Personal',
      priority: priority || 'Medium',
      deadline: deadline || 'Today',
      dueTime: dueTime || '',
      completed: false,
      createdAt: new Date().toISOString(),
    };
    const created = storageAdapter.addTask(newTask);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updated = storageAdapter.updateTask(id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    storageAdapter.deleteTask(id);
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== LONG TERM GOALS ===================
router.get('/goals', (req, res) => {
  try {
    res.json(storageAdapter.getGoals());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/goals', (req, res) => {
  try {
    const { title, category, targetDate, progress, notes, checkpoints } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'Goal title is required' });
    }
    const newGoal = {
      id: 'goal-' + Date.now(),
      title,
      category: category || 'General',
      targetDate: targetDate || '',
      progress: progress || 0,
      notes: notes || '',
      checkpoints: checkpoints || [],
      createdAt: new Date().toISOString(),
    };
    const created = storageAdapter.addGoal(newGoal);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/goals/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updated = storageAdapter.updateGoal(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Goal not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/goals/:id', (req, res) => {
  try {
    const { id } = req.params;
    storageAdapter.deleteGoal(id);
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== STICKY NOTES ===================
router.get('/notes', (req, res) => {
  try {
    res.json(storageAdapter.getStickyNotes());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/notes', (req, res) => {
  try {
    const { content, color, pinned, x, y } = req.body;
    const newNote = {
      id: 'note-' + Date.now(),
      content: content || 'New sticky note...',
      color: color || 'lavender',
      pinned: !!pinned,
      x: typeof x === 'number' ? x : Math.floor(Math.random() * 200),
      y: typeof y === 'number' ? y : Math.floor(Math.random() * 150),
      updatedAt: new Date().toISOString(),
    };
    const created = storageAdapter.addStickyNote(newNote);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/notes/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updated = storageAdapter.updateStickyNote(id, { ...req.body, updatedAt: new Date().toISOString() });
    if (!updated) return res.status(404).json({ error: 'Note not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/notes/:id', (req, res) => {
  try {
    const { id } = req.params;
    storageAdapter.deleteStickyNote(id);
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== SCRATCHPAD ===================
router.get('/scratchpad', (req, res) => {
  try {
    res.json({ text: storageAdapter.getScratchpad() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/scratchpad', (req, res) => {
  try {
    const { text } = req.body;
    storageAdapter.saveScratchpad(text || '');
    res.json({ success: true, text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== COMPANION ===================
router.get('/companion', (req, res) => {
  try {
    res.json(storageAdapter.getCompanion());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/companion', (req, res) => {
  try {
    const updated = storageAdapter.updateCompanion(req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== PROGRESS & STUDY ===================
router.get('/progress', (req, res) => {
  try {
    res.json(storageAdapter.getProgress());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/progress', (req, res) => {
  try {
    const updated = storageAdapter.updateProgress(req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/progress/study', (req, res) => {
  try {
    const { hours, category } = req.body;
    const updated = storageAdapter.addStudyTime(Number(hours) || 0.5, category);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== GARDEN ===================
router.get('/garden', (req, res) => {
  try {
    res.json(storageAdapter.getGarden());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/garden', (req, res) => {
  try {
    const updated = storageAdapter.updateGarden(req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
