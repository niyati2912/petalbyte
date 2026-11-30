import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { COMPANIONS } from '../utils/companionData';
import { 
  Plus, Check, Trash2, Calendar, Clock, Tag, AlertCircle, 
  Sparkles, Filter, ChevronRight, Award
} from 'lucide-react';

const CATEGORIES = [
  'All',
  'DSA',
  'SQL',
  'MongoDB',
  'Operating Systems',
  'Java',
  'Game Development',
  'AI/ML',
  'Open Source',
  'Personal',
];

const CATEGORY_COLORS = {
  DSA: 'bg-cottage-lavender-100 text-cottage-lavender-800 border-cottage-lavender-300',
  SQL: 'bg-blue-100 text-blue-800 border-blue-300',
  MongoDB: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  'Operating Systems': 'bg-amber-100 text-amber-800 border-amber-300',
  Java: 'bg-orange-100 text-orange-800 border-orange-300',
  'Game Development': 'bg-purple-100 text-purple-800 border-purple-300',
  'AI/ML': 'bg-pink-100 text-pink-800 border-pink-300',
  'Open Source': 'bg-teal-100 text-teal-800 border-teal-300',
  Personal: 'bg-cottage-sage-100 text-cottage-sage-700 border-cottage-sage-300',
};

const PRIORITY_BADGES = {
  Low: 'bg-gray-100 text-gray-700 border-gray-300',
  Medium: 'bg-cottage-butter-200 text-[#5A432B] border-cottage-butter-300',
  High: 'bg-cottage-blush-200 text-[#7A2B42] border-cottage-blush-300',
  Urgent: 'bg-red-100 text-red-700 border-red-300 animate-pulse font-bold',
};

export const TodayTasks = () => {
  const { tasks, addTask, toggleTask, deleteTask, companion } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('all'); // 'all' | 'pending' | 'completed'

  // Form State
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('DSA');
  const [priority, setPriority] = useState('Medium');
  const [dueTime, setDueTime] = useState('18:00');
  const [deadline, setDeadline] = useState('Today at 6:00 PM');

  const now = new Date();
  const dateFormatted = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await addTask({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueTime,
      deadline: deadline || `Today at ${dueTime}`,
    });

    setTitle('');
    setDescription('');
    setIsAdding(false);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesCategory = activeCategory === 'All' || task.category === activeCategory;
    const matchesStatus =
      filterStatus === 'all'
        ? true
        : filterStatus === 'pending'
        ? !task.completed
        : task.completed;
    return matchesCategory && matchesStatus;
  });

  const pendingCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const completionPercentage = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Top Banner: Date, Time & Cottage Progress Summary */}
      <div className="bg-white rounded-3xl p-6 border border-[#EFE5D3] shadow-cottage flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cottage-lavender-600 mb-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Daily Cottage Planner</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#382819]">
            Today's Agenda: {dateFormatted}
          </h2>
          <p className="text-xs text-[#8A6D4B] mt-0.5">
            Focus gently on one task at a time. The companion cheers every single checkpoint! 🌸
          </p>
        </div>

        {/* Progress Circular Pill */}
        <div className="flex items-center gap-4 bg-[#FAF7F2] p-3 rounded-2xl border border-[#E4D3BA]">
          <div className="text-right">
            <p className="text-xs font-bold text-[#5A432B]">Completion Rate</p>
            <p className="text-xl font-bold font-mono text-cottage-lavender-600">
              {completionPercentage}%
            </p>
            <p className="text-[11px] text-[#8A6D4B]">
              {completedCount} of {tasks.length} tasks done
            </p>
          </div>
          {/* Progress bar visual */}
          <div className="w-16 h-16 rounded-full border-4 border-cottage-lavender-100 flex items-center justify-center relative">
            <span className="text-xl">
              {completionPercentage === 100 ? '🌻' : completionPercentage > 50 ? '🌸' : '🌱'}
            </span>
          </div>
        </div>
      </div>

      {/* Special Duck with Knife Overdue Warning Alert if 3+ tasks pending or threatLevel active */}
      {pendingCount >= 3 && (
        <div className="bg-gradient-to-r from-cottage-blush-100 to-amber-50 border-2 border-cottage-blush-300 rounded-3xl p-4 shadow-paper flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white border border-cottage-blush-200 flex-shrink-0 flex items-center justify-center p-1 shadow-sm">
            <img
              src="./assets/animals/duck.png"
              alt="Sir Quacks-a-Lot with Knife"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold uppercase tracking-wider border border-red-200">
                Duck Accountability Officer 🔪
              </span>
              <span className="text-xs font-bold text-red-800">
                {pendingCount} Tasks Awaiting Your Attention!
              </span>
            </div>
            <p className="text-xs text-[#5A432B] font-medium mt-1">
              "You’ve been ignoring these tasks! Don't make me sharpen this knife any further! Knock out at least one task right now and claim your 50 XP!" 🐥⚔️
            </p>
          </div>
          <button
            onClick={() => {
              const firstUndone = tasks.find(t => !t.completed);
              if (firstUndone) toggleTask(firstUndone.id);
            }}
            className="px-3.5 py-2 rounded-xl bg-cottage-blush-400 hover:bg-cottage-blush-500 text-white text-xs font-bold shadow-paper transition-all flex items-center gap-1.5 flex-shrink-0"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Knock One Out Now!</span>
          </button>
        </div>
      )}

      {/* Controls: Category Filter Chips + Add Task Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                activeCategory === cat
                  ? 'bg-cottage-lavender-500 text-white border-cottage-lavender-600 shadow-paper'
                  : 'bg-white text-[#7A543A] border-[#E8DEC8] hover:bg-[#FAF7F2]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Right Filter & Add Button */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="flex bg-[#F5EFE4] p-0.5 rounded-xl border border-[#E4D3BA] text-xs font-semibold">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-2.5 py-1 rounded-lg ${filterStatus === 'all' ? 'bg-white text-[#48307D] shadow-sm' : 'text-[#8A6D4B]'}`}
            >
              All ({tasks.length})
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-2.5 py-1 rounded-lg ${filterStatus === 'pending' ? 'bg-white text-[#48307D] shadow-sm' : 'text-[#8A6D4B]'}`}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setFilterStatus('completed')}
              className={`px-2.5 py-1 rounded-lg ${filterStatus === 'completed' ? 'bg-white text-[#48307D] shadow-sm' : 'text-[#8A6D4B]'}`}
            >
              Done ({completedCount})
            </button>
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-cottage-lavender-500 hover:bg-cottage-lavender-600 text-white text-xs font-bold shadow-paper transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* New Task Inline Modal / Form */}
      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-5 border-2 border-cottage-lavender-200 shadow-cottage space-y-4 animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between border-b border-[#F5EFE4] pb-2">
            <h3 className="text-sm font-bold font-serif text-[#382819] flex items-center gap-2">
              <span>🌸</span> Create New Cottage Task
            </h3>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-xs text-[#AC906D] hover:text-[#5A432B]"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#5A432B] mb-1">
                Task Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Practice B-Tree deletions, Review OS paging..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8DEC8] focus:border-cottage-lavender-400 focus:outline-none text-xs bg-[#FCFBF9]"
                required
                autoFocus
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
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5A432B] mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8DEC8] focus:border-cottage-lavender-400 focus:outline-none text-xs bg-[#FCFBF9]"
              >
                <option value="Low">Low (Gentle pace)</option>
                <option value="Medium">Medium (Regular focus)</option>
                <option value="High">High (Important today)</option>
                <option value="Urgent">Urgent (Before the duck strikes!)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5A432B] mb-1">
                Due Time & Deadline
              </label>
              <div className="flex gap-2">
                <input
                  type="time"
                  value={dueTime}
                  onChange={(e) => {
                    setDueTime(e.target.value);
                    setDeadline(`Today at ${e.target.value}`);
                  }}
                  className="px-3 py-2 rounded-xl border border-[#E8DEC8] text-xs bg-[#FCFBF9]"
                />
                <input
                  type="text"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  placeholder="e.g., Today at 6:00 PM"
                  className="flex-1 px-3 py-2 rounded-xl border border-[#E8DEC8] text-xs bg-[#FCFBF9]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5A432B] mb-1">
              Description / Notes (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add key formulas, references, or reminder details..."
              rows={2}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E8DEC8] focus:border-cottage-lavender-400 focus:outline-none text-xs bg-[#FCFBF9]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 rounded-xl border border-[#E8DEC8] text-xs font-bold text-[#8A6D4B] hover:bg-[#FAF7F2]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-cottage-lavender-500 hover:bg-cottage-lavender-600 text-white text-xs font-bold shadow-paper"
            >
              Plant Task in Garden 🌸
            </button>
          </div>
        </form>
      )}

      {/* Task List */}
      <div className="space-y-2.5">
        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 border border-[#EFE5D3] text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-cottage-lavender-100 flex items-center justify-center mx-auto text-2xl">
              🌸
            </div>
            <h3 className="font-serif font-bold text-lg text-[#382819]">
              No tasks found in this view
            </h3>
            <p className="text-xs text-[#8A6D4B] max-w-sm mx-auto">
              Your cottage list is clear. Add your immediate goals for today or relax in the sunshine!
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`rounded-2xl p-4 transition-all duration-200 border flex items-start justify-between gap-3 shadow-paper ${
                task.completed
                  ? 'bg-[#FAF7F2]/80 border-[#E8DEC8] opacity-70'
                  : 'bg-white border-[#EFE5D3] hover:border-cottage-lavender-300'
              }`}
            >
              {/* Left: Checkbox & Details */}
              <div className="flex items-start gap-3.5 flex-1">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`mt-0.5 w-6 h-6 rounded-xl border-2 flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-cottage-lavender-500 border-cottage-lavender-600 text-white'
                      : 'border-[#CFBC9F] hover:border-cottage-lavender-500 bg-white'
                  }`}
                  title={task.completed ? 'Mark uncompleted' : 'Mark completed (+50 XP!)'}
                >
                  {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </button>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    {/* Category Tag */}
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                        CATEGORY_COLORS[task.category] || 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {task.category}
                    </span>

                    {/* Priority Tag */}
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        PRIORITY_BADGES[task.priority] || 'bg-gray-100'
                      }`}
                    >
                      {task.priority}
                    </span>

                    {/* Deadline */}
                    {task.deadline && (
                      <span className="text-[11px] text-[#8A6D4B] font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#AC906D]" />
                        <span>{task.deadline}</span>
                      </span>
                    )}
                  </div>

                  <h4
                    className={`text-sm font-bold text-[#382819] ${
                      task.completed ? 'line-through text-[#8A6D4B]' : ''
                    }`}
                  >
                    {task.title}
                  </h4>

                  {task.description && (
                    <p className="text-xs text-[#7A543A] mt-1 leading-relaxed">
                      {task.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-1.5 rounded-xl text-[#CFBC9F] hover:text-red-500 hover:bg-red-50 transition-all"
                  title="Delete task"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
