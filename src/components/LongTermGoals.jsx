import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Target, Plus, CheckCircle, Circle, Trash2, Calendar, ChevronRight, Edit3 } from 'lucide-react';

export const LongTermGoals = () => {
  const { goals, addGoal, updateGoal, deleteGoal } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('DSA');
  const [targetDate, setTargetDate] = useState('2027-06-30');
  const [notes, setNotes] = useState('');
  const [newCheckpointText, setNewCheckpointText] = useState('');
  const [checkpoints, setCheckpoints] = useState([]);

  const handleAddCheckpoint = () => {
    if (!newCheckpointText.trim()) return;
    setCheckpoints([
      ...checkpoints,
      { id: 'cp-' + Date.now(), title: newCheckpointText.trim(), done: false },
    ]);
    setNewCheckpointText('');
  };

  const handleRemoveCheckpoint = (idx) => {
    setCheckpoints(checkpoints.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await addGoal({
      title: title.trim(),
      category,
      targetDate,
      progress: checkpoints.length > 0 ? Math.round((checkpoints.filter(c => c.done).length / checkpoints.length) * 100) : 0,
      notes: notes.trim(),
      checkpoints,
    });

    setTitle('');
    setNotes('');
    setCheckpoints([]);
    setIsAdding(false);
  };

  const toggleCheckpoint = async (goal, cpId) => {
    const updatedCps = goal.checkpoints.map((cp) =>
      cp.id === cpId ? { ...cp, done: !cp.done } : cp
    );
    const doneCount = updatedCps.filter((c) => c.done).length;
    const progress = Math.round((doneCount / updatedCps.length) * 100);

    await updateGoal(goal.id, {
      checkpoints: updatedCps,
      progress,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-[#EFE5D3] shadow-cottage flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cottage-lavender-600 mb-1">
            <Target className="w-3.5 h-3.5" />
            <span>Horizon Vision</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#382819]">
            Long-Term Aspirations & Milestones
          </h2>
          <p className="text-xs text-[#8A6D4B] mt-0.5">
            Plant big dreams, break them into gentle checkpoints, and nurture them daily. 🌱
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cottage-lavender-500 hover:bg-cottage-lavender-600 text-white text-xs font-bold shadow-paper transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Long-Term Goal</span>
        </button>
      </div>

      {/* Add Goal Form */}
      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 border-2 border-cottage-lavender-200 shadow-cottage space-y-4 animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between border-b border-[#F5EFE4] pb-2">
            <h3 className="text-sm font-bold font-serif text-[#382819] flex items-center gap-2">
              <span>🎯</span> Define Long-Term Vision
            </h3>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-xs text-[#AC906D] hover:text-[#5A432B]"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#5A432B] mb-1">
                Goal Vision / Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Master Full-Stack Architecture & Land Senior Role..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8DEC8] focus:border-cottage-lavender-400 focus:outline-none text-xs bg-[#FCFBF9]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5A432B] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8DEC8] focus:border-cottage-lavender-400 focus:outline-none text-xs bg-[#FCFBF9]"
              >
                <option value="DSA">DSA</option>
                <option value="SQL">SQL</option>
                <option value="MongoDB">MongoDB</option>
                <option value="Operating Systems">Operating Systems</option>
                <option value="Java">Java</option>
                <option value="Game Development">Game Development</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Open Source">Open Source</option>
                <option value="Personal">Personal</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#5A432B] mb-1">
                Target Completion Date
              </label>
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs bg-[#FCFBF9]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5A432B] mb-1">
                Notes & Roadmap Details
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Key milestones, books, project ideas..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs bg-[#FCFBF9]"
              />
            </div>
          </div>

          {/* Checkpoint Builder */}
          <div>
            <label className="block text-xs font-bold text-[#5A432B] mb-1">
              Checkpoints / Milestones
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newCheckpointText}
                onChange={(e) => setNewCheckpointText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCheckpoint();
                  }
                }}
                placeholder="Add milestone (e.g. Finish NeetCode 150) and press Enter or Add..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs bg-[#FCFBF9]"
              />
              <button
                type="button"
                onClick={handleAddCheckpoint}
                className="px-3 py-2 rounded-xl bg-[#F5EFE4] hover:bg-[#EFE5D3] text-xs font-bold text-[#5A432B]"
              >
                + Add Milestone
              </button>
            </div>

            {checkpoints.length > 0 && (
              <div className="space-y-1.5 p-2 bg-[#FAF7F2] rounded-xl border border-[#EFE5D3]">
                {checkpoints.map((cp, idx) => (
                  <div key={cp.id} className="flex items-center justify-between text-xs text-[#5A432B] px-2 py-1">
                    <span>• {cp.title}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveCheckpoint(idx)}
                      className="text-red-400 hover:text-red-600 font-bold"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 rounded-xl border border-[#E8DEC8] text-xs font-bold text-[#8A6D4B]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-cottage-lavender-500 hover:bg-cottage-lavender-600 text-white text-xs font-bold shadow-paper"
            >
              Save Long-Term Goal
            </button>
          </div>
        </form>
      )}

      {/* Goal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {goals.map((goal) => {
          const totalCp = (goal.checkpoints || []).length;
          const doneCp = (goal.checkpoints || []).filter((c) => c.done).length;
          const percent = totalCp > 0 ? Math.round((doneCp / totalCp) * 100) : (goal.progress || 0);

          return (
            <div
              key={goal.id}
              className="bg-white rounded-3xl p-5 border border-[#EFE5D3] shadow-paper flex flex-col justify-between hover:border-cottage-lavender-300 transition-all space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-cottage-lavender-100 text-cottage-lavender-800 border border-cottage-lavender-200">
                    {goal.category || 'General'}
                  </span>
                  <div className="flex items-center gap-1">
                    {goal.targetDate && (
                      <span className="text-[11px] text-[#8A6D4B] font-medium flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#AC906D]" />
                        <span>Target: {goal.targetDate}</span>
                      </span>
                    )}
                    <button
                      onClick={() => deleteGoal(goal.id)}
                      className="p-1 text-[#CFBC9F] hover:text-red-500"
                      title="Delete goal"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-base font-serif font-bold text-[#382819] leading-snug">
                  {goal.title}
                </h3>

                {goal.notes && (
                  <p className="text-xs text-[#8A6D4B] mt-1.5 italic">
                    "{goal.notes}"
                  </p>
                )}
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#5A432B] mb-1">
                  <span>Progress</span>
                  <span className="font-mono text-cottage-lavender-600">{percent}%</span>
                </div>
                <div className="w-full h-2.5 bg-[#F5EFE4] rounded-full overflow-hidden border border-[#E4D3BA]">
                  <div
                    className="h-full bg-gradient-to-r from-cottage-lavender-400 to-cottage-lavender-600 transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              {/* Checkpoints Checklist */}
              {goal.checkpoints && goal.checkpoints.length > 0 && (
                <div className="bg-[#FAF7F2] p-3 rounded-2xl border border-[#EFE5D3] space-y-1.5">
                  <p className="text-[11px] font-bold text-[#7A543A] uppercase tracking-wider">
                    Milestones ({doneCp}/{totalCp})
                  </p>
                  <div className="space-y-1">
                    {goal.checkpoints.map((cp) => (
                      <button
                        key={cp.id}
                        onClick={() => toggleCheckpoint(goal, cp.id)}
                        className="w-full flex items-center gap-2 text-left text-xs py-0.5 hover:text-cottage-lavender-700 transition-all"
                      >
                        {cp.done ? (
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-[#CFBC9F] flex-shrink-0" />
                        )}
                        <span className={cp.done ? 'line-through text-[#8A6D4B]' : 'text-[#382819] font-medium'}>
                          {cp.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
