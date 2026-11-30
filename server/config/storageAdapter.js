import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.resolve(__dirname, '../data/store.json');

// Default initial state
const getInitialState = () => ({
  companion: {
    activeCompanion: 'cat1', // 'cat1' | 'bananacat' | 'capybara' | 'duck'
    mood: 'happy', // 'idle' | 'happy' | 'sleepy' | 'reminder' | 'celebration' | 'urgent'
    name: 'Mochi',
    customName: 'Mochi',
    threatLevel: 0, // 0 to 4 (increases if tasks are ignored for days!)
    lastTaskCompletedAt: new Date().toISOString(),
  },
  tasks: [
    {
      id: 'task-1',
      title: 'Practice Binary Tree traversals (Inorder & Level-order)',
      description: 'Focus on recursion and BFS queue technique.',
      category: 'DSA',
      priority: 'High',
      deadline: 'Today at 5:00 PM',
      dueTime: '17:00',
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-2',
      title: 'Review MongoDB aggregation pipelines ($lookup & $group)',
      description: 'Understand stage performance and indexing.',
      category: 'MongoDB',
      priority: 'Medium',
      deadline: 'Today at 7:30 PM',
      dueTime: '19:30',
      completed: true,
      completedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-3',
      title: 'Operating Systems: Study Page Faults and Demand Paging',
      description: 'Review LRU and FIFO page replacement algorithms.',
      category: 'Operating Systems',
      priority: 'High',
      deadline: 'Today at 9:00 PM',
      dueTime: '21:00',
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-4',
      title: 'Brew fresh lavender chamomile tea and stretch',
      description: 'Cottagecore break to rest eyes and recharge.',
      category: 'Personal',
      priority: 'Low',
      deadline: 'Today at 6:00 PM',
      dueTime: '18:00',
      completed: true,
      completedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    },
  ],
  longTermGoals: [
    {
      id: 'goal-1',
      title: 'Master Data Structures & Algorithms for Technical Rounds',
      category: 'DSA',
      targetDate: '2027-03-31',
      progress: 65,
      notes: 'Completed Arrays, Strings, Trees. Moving to Graphs and DP.',
      checkpoints: [
        { id: 'cp-1', title: 'Blind 75 Curated List', done: true },
        { id: 'cp-2', title: 'Graph BFS/DFS & Dijkstra', done: false },
        { id: 'cp-3', title: 'Dynamic Programming Patterns', done: false },
      ],
    },
    {
      id: 'goal-2',
      title: 'Design and Deploy Full-Stack Microservices Architecture',
      category: 'AI/ML',
      targetDate: '2027-05-15',
      progress: 40,
      notes: 'Building robust Node/Python backend with event streaming.',
      checkpoints: [
        { id: 'cp-4', title: 'Database Schema & Caching Layer', done: true },
        { id: 'cp-5', title: 'Model Inference API', done: false },
      ],
    },
  ],
  stickyNotes: [
    {
      id: 'note-1',
      content: '🌸 Remember: Consistency over perfection. Little drops of water make a mighty ocean.',
      color: 'lavender', // 'lavender' | 'blush' | 'cream' | 'sage' | 'butter' | 'peach'
      pinned: true,
      x: 20,
      y: 20,
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'note-2',
      content: '📌 Java streams checklist:\n• map() vs flatMap()\n• collect(Collectors.toList())\n• filter() predicates',
      color: 'butter',
      pinned: false,
      x: 260,
      y: 20,
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'note-3',
      content: '🔪 "Did you complete today\'s DSA task?"\n— The Duck with Knife is watching you closely!',
      color: 'blush',
      pinned: true,
      x: 500,
      y: 20,
      updatedAt: new Date().toISOString(),
    },
  ],
  quickScratchpad: 'Quick notes & ideas:\n- Look up B-tree indexing vs LSM tree\n- Water the desk plant 🌱',
  progress: {
    xp: 280,
    level: 3,
    streak: 4,
    studyHoursToday: 2.5,
    totalStudyHours: 34.5,
    weeklyStudyHours: [2.0, 3.5, 4.0, 2.5, 3.0, 0, 0],
    categoryProgress: {
      DSA: 14,
      MongoDB: 8,
      'Operating Systems': 6,
      Java: 5,
      'AI/ML': 4,
      Personal: 12,
    },
  },
  garden: {
    mode: 'sunny', // 'sunny' | 'rainy' | 'auto'
    level: 2,
    bloomedFlowers: 12,
    unlockedItems: ['daisies', 'lavender_patch', 'butterflies', 'stone_birdbath'],
    firefliesEnabled: true,
  },
});

class StorageAdapter {
  constructor() {
    this.memoryData = null;
    this.init();
  }

  init() {
    try {
      const dir = path.dirname(DATA_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, 'utf-8');
        this.memoryData = JSON.parse(raw);
      } else {
        this.memoryData = getInitialState();
        this.save();
      }
    } catch (err) {
      console.warn('[StorageAdapter] Could not read file, initializing in-memory fallback:', err.message);
      this.memoryData = getInitialState();
    }
  }

  save() {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.memoryData, null, 2), 'utf-8');
    } catch (err) {
      console.error('[StorageAdapter] Failed to save store.json:', err.message);
    }
  }

  getData() {
    if (!this.memoryData) this.init();
    return this.memoryData;
  }

  // Tasks
  getTasks() {
    return this.getData().tasks || [];
  }

  addTask(task) {
    const data = this.getData();
    data.tasks = [task, ...(data.tasks || [])];
    this.save();
    return task;
  }

  updateTask(id, updates) {
    const data = this.getData();
    const index = (data.tasks || []).findIndex(t => t.id === id);
    if (index !== -1) {
      data.tasks[index] = { ...data.tasks[index], ...updates };
      // Check if task completed
      if (updates.completed) {
        data.companion.lastTaskCompletedAt = new Date().toISOString();
        data.companion.threatLevel = 0;
        data.progress.xp = (data.progress.xp || 0) + 50;
        data.progress.level = Math.floor(data.progress.xp / 100) + 1;
      }
      this.save();
      return data.tasks[index];
    }
    return null;
  }

  deleteTask(id) {
    const data = this.getData();
    data.tasks = (data.tasks || []).filter(t => t.id !== id);
    this.save();
    return true;
  }

  // Long-Term Goals
  getGoals() {
    return this.getData().longTermGoals || [];
  }

  addGoal(goal) {
    const data = this.getData();
    data.longTermGoals = [goal, ...(data.longTermGoals || [])];
    this.save();
    return goal;
  }

  updateGoal(id, updates) {
    const data = this.getData();
    const index = (data.longTermGoals || []).findIndex(g => g.id === id);
    if (index !== -1) {
      data.longTermGoals[index] = { ...data.longTermGoals[index], ...updates };
      this.save();
      return data.longTermGoals[index];
    }
    return null;
  }

  deleteGoal(id) {
    const data = this.getData();
    data.longTermGoals = (data.longTermGoals || []).filter(g => g.id !== id);
    this.save();
    return true;
  }

  // Sticky Notes
  getStickyNotes() {
    return this.getData().stickyNotes || [];
  }

  addStickyNote(note) {
    const data = this.getData();
    data.stickyNotes = [note, ...(data.stickyNotes || [])];
    this.save();
    return note;
  }

  updateStickyNote(id, updates) {
    const data = this.getData();
    const index = (data.stickyNotes || []).findIndex(n => n.id === id);
    if (index !== -1) {
      data.stickyNotes[index] = { ...data.stickyNotes[index], ...updates };
      this.save();
      return data.stickyNotes[index];
    }
    return null;
  }

  deleteStickyNote(id) {
    const data = this.getData();
    data.stickyNotes = (data.stickyNotes || []).filter(n => n.id !== id);
    this.save();
    return true;
  }

  // Quick Scratchpad
  getScratchpad() {
    return this.getData().quickScratchpad || '';
  }

  saveScratchpad(text) {
    const data = this.getData();
    data.quickScratchpad = text;
    this.save();
    return text;
  }

  // Companion
  getCompanion() {
    return this.getData().companion;
  }

  updateCompanion(updates) {
    const data = this.getData();
    data.companion = { ...data.companion, ...updates };
    this.save();
    return data.companion;
  }

  // Progress
  getProgress() {
    return this.getData().progress;
  }

  updateProgress(updates) {
    const data = this.getData();
    data.progress = { ...data.progress, ...updates };
    this.save();
    return data.progress;
  }

  addStudyTime(hours, category) {
    const data = this.getData();
    data.progress.studyHoursToday = (data.progress.studyHoursToday || 0) + hours;
    data.progress.totalStudyHours = (data.progress.totalStudyHours || 0) + hours;
    data.progress.xp = (data.progress.xp || 0) + Math.round(hours * 30);
    data.progress.level = Math.floor(data.progress.xp / 100) + 1;
    if (category) {
      data.progress.categoryProgress = data.progress.categoryProgress || {};
      data.progress.categoryProgress[category] = (data.progress.categoryProgress[category] || 0) + 1;
    }
    this.save();
    return data.progress;
  }

  // Garden
  getGarden() {
    return this.getData().garden;
  }

  updateGarden(updates) {
    const data = this.getData();
    data.garden = { ...data.garden, ...updates };
    this.save();
    return data.garden;
  }
}

export const storageAdapter = new StorageAdapter();
