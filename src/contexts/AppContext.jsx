import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { clampCompanionScale } from '../utils/companionData';

const AppContext = createContext();

const API_BASE = window.location.protocol === 'file:' ? 'http://localhost:5000/api' : '/api';

// Simple Web Audio Sound Synthesizer for cozy sound effects without external audio files
const playCozyChime = (type = 'success') => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    if (type === 'success') {
      // Pleasant dual chime (F5 -> A5 -> C6)
      const now = ctx.currentTime;
      [698.46, 880.00, 1046.50].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0, now + idx * 0.1);
        gain.gain.linearRampToValueAtTime(0.2, now + idx * 0.1 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.85);
      });
    } else if (type === 'knife') {
      // Funny dramatic mini blade slice tone
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.25);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'pop') {
      // Soft gentle bubble pop
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    }
  } catch (e) {
    // Audio context may be restricted by browser policy before first interaction
  }
};

export const AppProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [goals, setGoals] = useState([]);
  const [stickyNotes, setStickyNotes] = useState([]);
  const [scratchpad, setScratchpad] = useState('');
  const [companion, setCompanion] = useState({
    activeCompanion: 'cat1',
    mood: 'happy',
    name: 'Mochi',
    threatLevel: 0,
    scale: 1,
    lastTaskCompletedAt: new Date().toISOString(),
  });
  const scalePersistTimerRef = useRef(null);
  const [progress, setProgress] = useState({
    xp: 280,
    level: 3,
    streak: 4,
    studyHoursToday: 2.5,
    totalStudyHours: 34.5,
    categoryProgress: {},
  });
  const [garden, setGarden] = useState({
    mode: 'sunny',
    level: 2,
    bloomedFlowers: 12,
    unlockedItems: ['daisies', 'lavender_patch', 'butterflies', 'stone_birdbath'],
    firefliesEnabled: true,
  });
  const [storageStatus, setStorageStatus] = useState('local_file');
  const [loading, setLoading] = useState(true);

  // Fetch initial data from backend API
  const fetchAllData = async () => {
    try {
      const [healthRes, tasksRes, goalsRes, notesRes, scratchRes, compRes, progRes, gardenRes] =
        await Promise.all([
          fetch(`${API_BASE}/health`).catch(() => null),
          fetch(`${API_BASE}/tasks`).catch(() => null),
          fetch(`${API_BASE}/goals`).catch(() => null),
          fetch(`${API_BASE}/notes`).catch(() => null),
          fetch(`${API_BASE}/scratchpad`).catch(() => null),
          fetch(`${API_BASE}/companion`).catch(() => null),
          fetch(`${API_BASE}/progress`).catch(() => null),
          fetch(`${API_BASE}/garden`).catch(() => null),
        ]);

      if (healthRes && healthRes.ok) {
        const h = await healthRes.json();
        setStorageStatus(h.storage || 'local_file');
      }
      if (tasksRes && tasksRes.ok) setTasks(await tasksRes.json());
      if (goalsRes && goalsRes.ok) setGoals(await goalsRes.json());
      if (notesRes && notesRes.ok) setStickyNotes(await notesRes.json());
      if (scratchRes && scratchRes.ok) {
        const s = await scratchRes.json();
        setScratchpad(s.text || '');
      }
      if (compRes && compRes.ok) setCompanion(await compRes.json());
      if (progRes && progRes.ok) setProgress(await progRes.json());
      if (gardenRes && gardenRes.ok) setGarden(await gardenRes.json());
    } catch (err) {
      console.warn('Backend sync failed, running with local in-memory fallback:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();

    // Listen for cross-window Electron state broadcasts
    if (window.electronAPI?.onStateUpdate) {
      const unsubscribe = window.electronAPI.onStateUpdate((data) => {
        if (data.activeCompanion) {
          setCompanion((prev) => ({ ...prev, activeCompanion: data.activeCompanion }));
        }
        if (data.mood) {
          setCompanion((prev) => ({ ...prev, mood: data.mood }));
        }
        if (typeof data.scale === 'number') {
          setCompanion((prev) => ({ ...prev, scale: clampCompanionScale(data.scale) }));
        }
        if (data.tasks) setTasks(data.tasks);
        if (data.progress) setProgress(data.progress);
        if (data.garden) setGarden(data.garden);
      });
      return unsubscribe;
    }
  }, []);

  // Compute threat level based on overdue tasks & days without completing tasks
  useEffect(() => {
    const uncompletedTasks = tasks.filter((t) => !t.completed);
    if (uncompletedTasks.length >= 4) {
      setCompanion((prev) => ({ ...prev, threatLevel: 3 }));
    }
  }, [tasks]);

  // Sync state broadcast to Electron main process
  const broadcastChange = (patch) => {
    if (window.electronAPI?.sendStateUpdate) {
      window.electronAPI.sendStateUpdate(patch);
    }
  };

  // ================= TASKS ACTIONS =================
  const addTask = async (taskData) => {
    try {
      playCozyChime('pop');
      const res = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
      });
      if (res.ok) {
        const created = await res.json();
        const updated = [created, ...tasks];
        setTasks(updated);
        broadcastChange({ tasks: updated });
        return created;
      }
    } catch (err) {
      console.error('Failed to add task:', err);
    }
  };

  const toggleTask = async (id) => {
    const target = tasks.find((t) => t.id === id);
    if (!target) return;
    const willBeCompleted = !target.completed;

    if (willBeCompleted) {
      playCozyChime('success');
      // Trigger festive cottage confetti
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#C7B7EB', '#F7D3DF', '#FEF7BD', '#ABC2A7'],
      });
      // Temporarily set companion mood to celebration
      setCompanion((prev) => ({ ...prev, mood: 'celebration', threatLevel: 0 }));
      setTimeout(() => {
        setCompanion((prev) => ({ ...prev, mood: 'happy' }));
      }, 4000);
    }

    try {
      const res = await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          completed: willBeCompleted,
          completedAt: willBeCompleted ? new Date().toISOString() : null,
        }),
      });
      if (res.ok) {
        const updatedTask = await res.json();
        const nextTasks = tasks.map((t) => (t.id === id ? updatedTask : t));
        setTasks(nextTasks);
        broadcastChange({ tasks: nextTasks });

        // Refresh progress
        const progRes = await fetch(`${API_BASE}/progress`);
        if (progRes.ok) {
          const newProg = await progRes.json();
          setProgress(newProg);
          broadcastChange({ progress: newProg });
        }
      }
    } catch (err) {
      console.error('Failed to toggle task:', err);
    }
  };

  const deleteTask = async (id) => {
    try {
      playCozyChime('pop');
      const res = await fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE' });
      if (res.ok) {
        const nextTasks = tasks.filter((t) => t.id !== id);
        setTasks(nextTasks);
        broadcastChange({ tasks: nextTasks });
      }
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  };

  // ================= GOALS ACTIONS =================
  const addGoal = async (goalData) => {
    try {
      playCozyChime('pop');
      const res = await fetch(`${API_BASE}/goals`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(goalData),
      });
      if (res.ok) {
        const created = await res.json();
        setGoals([created, ...goals]);
        return created;
      }
    } catch (err) {
      console.error('Failed to add goal:', err);
    }
  };

  const updateGoal = async (id, updates) => {
    try {
      const res = await fetch(`${API_BASE}/goals/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        const updated = await res.json();
        setGoals(goals.map((g) => (g.id === id ? updated : g)));
      }
    } catch (err) {
      console.error('Failed to update goal:', err);
    }
  };

  const deleteGoal = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/goals/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setGoals(goals.filter((g) => g.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete goal:', err);
    }
  };

  // ================= STICKY NOTES ACTIONS =================
  const addStickyNote = async (noteData = {}) => {
    try {
      playCozyChime('pop');
      const res = await fetch(`${API_BASE}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noteData),
      });
      if (res.ok) {
        const created = await res.json();
        setStickyNotes([created, ...stickyNotes]);
      }
    } catch (err) {
      console.error('Failed to add sticky note:', err);
    }
  };

  const updateStickyNote = async (id, updates) => {
    try {
      const res = await fetch(`${API_BASE}/notes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        const updated = await res.json();
        setStickyNotes(stickyNotes.map((n) => (n.id === id ? updated : n)));
      }
    } catch (err) {
      console.error('Failed to update sticky note:', err);
    }
  };

  const deleteStickyNote = async (id) => {
    try {
      playCozyChime('pop');
      const res = await fetch(`${API_BASE}/notes/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setStickyNotes(stickyNotes.filter((n) => n.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete note:', err);
    }
  };

  // ================= SCRATCHPAD ACTION =================
  const saveScratchpadText = async (text) => {
    setScratchpad(text);
    try {
      await fetch(`${API_BASE}/scratchpad`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
    } catch (err) {
      console.error('Failed to save scratchpad:', err);
    }
  };

  // ================= COMPANION ACTIONS =================
  const setActiveCompanion = async (characterId) => {
    playCozyChime('pop');
    const updated = { ...companion, activeCompanion: characterId };
    setCompanion(updated);
    broadcastChange({ activeCompanion: characterId });
    try {
      await fetch(`${API_BASE}/companion`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
    } catch (err) {
      console.error('Failed to set companion:', err);
    }
  };

  const setCompanionMood = async (mood) => {
    const updated = { ...companion, mood };
    setCompanion(updated);
    broadcastChange({ mood });
    try {
      await fetch(`${API_BASE}/companion`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
    } catch (err) {
      console.error('Failed to set mood:', err);
    }
  };

  const setCompanionScale = (scale) => {
    const clamped = clampCompanionScale(scale);
    setCompanion((prev) => ({ ...prev, scale: clamped }));
    if (window.electronAPI?.setCompanionScale) {
      window.electronAPI.setCompanionScale(clamped);
    } else {
      broadcastChange({ scale: clamped });
    }
    if (scalePersistTimerRef.current) clearTimeout(scalePersistTimerRef.current);
    scalePersistTimerRef.current = setTimeout(() => {
      fetch(`${API_BASE}/companion`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scale: clamped }),
      }).catch((err) => console.error('Failed to set companion scale:', err));
    }, 150);
  };

  // ================= STUDY ACTIONS =================
  const recordStudySession = async (hours, category) => {
    playCozyChime('success');
    confetti({
      particleCount: 30,
      spread: 45,
      colors: ['#ABC2A7', '#C7B7EB', '#FCEB82'],
    });
    try {
      const res = await fetch(`${API_BASE}/progress/study`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hours, category }),
      });
      if (res.ok) {
        const newProg = await res.json();
        setProgress(newProg);
        broadcastChange({ progress: newProg });
      }
    } catch (err) {
      console.error('Failed to record study session:', err);
    }
  };

  // ================= GARDEN ACTIONS =================
  const toggleGardenMode = async () => {
    playCozyChime('pop');
    const nextMode = garden.mode === 'sunny' ? 'rainy' : 'sunny';
    const updated = { ...garden, mode: nextMode };
    setGarden(updated);
    broadcastChange({ garden: updated });
    try {
      await fetch(`${API_BASE}/garden`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
    } catch (err) {
      console.error('Failed to toggle garden mode:', err);
    }
  };

  return (
    <AppContext.Provider
      value={{
        tasks,
        goals,
        stickyNotes,
        scratchpad,
        companion,
        progress,
        garden,
        storageStatus,
        loading,
        addTask,
        toggleTask,
        deleteTask,
        addGoal,
        updateGoal,
        deleteGoal,
        addStickyNote,
        updateStickyNote,
        deleteStickyNote,
        saveScratchpadText,
        setActiveCompanion,
        setCompanionMood,
        setCompanionScale,
        recordStudySession,
        toggleGardenMode,
        playCozyChime,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
