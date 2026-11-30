import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { Play, Pause, RotateCcw, Clock, Award, Coffee, BookOpen } from 'lucide-react';

export const StudyTimer = () => {
  const { recordStudySession, progress, playCozyChime } = useApp();
  const [selectedMinutes, setSelectedMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [category, setCategory] = useState('DSA');
  const [mode, setMode] = useState('focus'); // 'focus' | 'break'

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      if (mode === 'focus') {
        const hoursSpent = Number((selectedMinutes / 60).toFixed(2));
        recordStudySession(hoursSpent, category);
        playCozyChime('success');
        alert(`🌸 Focus session complete! Logged ${selectedMinutes} minutes for ${category}! Enjoy a gentle break 🍵`);
        setMode('break');
        setTimeLeft(5 * 60);
      } else {
        playCozyChime('pop');
        alert('Break finished! Ready to step back into the study meadow? 🌿');
        setMode('focus');
        setTimeLeft(selectedMinutes * 60);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, selectedMinutes, category]);

  const setTimerPreset = (mins, timerMode = 'focus') => {
    setIsActive(false);
    setSelectedMinutes(mins);
    setTimeLeft(mins * 60);
    setMode(timerMode);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const totalSeconds = mode === 'focus' ? selectedMinutes * 60 : 5 * 60;
  const progressPercent = Math.round(((totalSeconds - timeLeft) / totalSeconds) * 100);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-[#EFE5D3] shadow-cottage flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cottage-lavender-600 mb-1">
            <Clock className="w-3.5 h-3.5" />
            <span>Cozy Study Sanctuary</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#382819]">
            Pomodoro & Focus Timer
          </h2>
          <p className="text-xs text-[#8A6D4B] mt-0.5">
            Log intentional study sessions. Every block grants XP, advances your level, and nurtures the garden! 🌸
          </p>
        </div>

        {/* Study Stats Summary */}
        <div className="flex items-center gap-3">
          <div className="bg-[#FAF7F2] px-4 py-2 rounded-2xl border border-[#E4D3BA] text-right">
            <p className="text-[11px] font-bold text-[#8A6D4B]">Today's Hours</p>
            <p className="text-lg font-mono font-bold text-cottage-lavender-600">
              {progress.studyHoursToday || 0} hrs
            </p>
          </div>
          <div className="bg-[#FAF7F2] px-4 py-2 rounded-2xl border border-[#E4D3BA] text-right">
            <p className="text-[11px] font-bold text-[#8A6D4B]">Total Study</p>
            <p className="text-lg font-mono font-bold text-[#5A432B]">
              {progress.totalStudyHours || 0} hrs
            </p>
          </div>
        </div>
      </div>

      {/* Main Timer Display Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-[#EFE5D3] shadow-cottage flex flex-col items-center justify-center text-center space-y-6">
          {/* Preset Buttons */}
          <div className="flex items-center gap-2 bg-[#F5EFE4] p-1.5 rounded-2xl border border-[#E4D3BA]">
            <button
              onClick={() => setTimerPreset(25, 'focus')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                mode === 'focus' && selectedMinutes === 25
                  ? 'bg-white text-cottage-lavender-700 shadow-sm'
                  : 'text-[#8A6D4B]'
              }`}
            >
              25m Focus
            </button>
            <button
              onClick={() => setTimerPreset(50, 'focus')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                mode === 'focus' && selectedMinutes === 50
                  ? 'bg-white text-cottage-lavender-700 shadow-sm'
                  : 'text-[#8A6D4B]'
              }`}
            >
              50m Deep
            </button>
            <button
              onClick={() => setTimerPreset(5, 'break')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                mode === 'break'
                  ? 'bg-white text-cottage-sage-700 shadow-sm'
                  : 'text-[#8A6D4B]'
              }`}
            >
              5m Tea Break
            </button>
          </div>

          {/* Big Time Display */}
          <div className="relative w-56 h-56 rounded-full border-8 border-cottage-lavender-100 flex flex-col items-center justify-center bg-[#FCFBF9] shadow-inner">
            <span className="text-4xl">{mode === 'focus' ? '📖' : '🍵'}</span>
            <span className="font-mono text-5xl font-bold text-[#382819] mt-2 tracking-tight">
              {formattedTime}
            </span>
            <span className="text-xs font-bold text-[#8A6D4B] mt-1 uppercase tracking-wider">
              {mode === 'focus' ? `Studying ${category}` : 'Gentle Rest'}
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                playCozyChime('pop');
                setIsActive(!isActive);
              }}
              className="px-6 py-3 rounded-2xl bg-cottage-lavender-500 hover:bg-cottage-lavender-600 text-white font-bold text-sm shadow-paper transition-all flex items-center gap-2"
            >
              {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isActive ? 'Pause Session' : 'Start Focus'}</span>
            </button>

            <button
              onClick={() => {
                setIsActive(false);
                setTimeLeft(selectedMinutes * 60);
              }}
              className="p-3 rounded-2xl border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#8A6D4B] shadow-sm"
              title="Reset Timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Subject & Category Target Card */}
        <div className="bg-[#FAF7F2] rounded-3xl p-6 border border-[#E8DEC8] shadow-paper flex flex-col justify-between space-y-4">
          <div>
            <h3 className="font-serif font-bold text-base text-[#382819] mb-1 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#8A6D4B]" />
              <span>Study Focus Area</span>
            </h3>
            <p className="text-xs text-[#8A6D4B] mb-3">
              Select the subject for this session:
            </p>

            <div className="space-y-2">
              {['DSA', 'SQL', 'MongoDB', 'Operating Systems', 'Java', 'AI/ML', 'Game Development', 'Personal'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold transition-all border flex items-center justify-between ${
                    category === cat
                      ? 'bg-white text-cottage-lavender-700 border-cottage-lavender-400 shadow-sm'
                      : 'bg-[#FAF5ED] text-[#7A543A] border-transparent hover:bg-white'
                  }`}
                >
                  <span>{cat}</span>
                  {category === cat && <span className="text-xs">✓</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-white border border-[#E4D3BA] text-center">
            <p className="text-[11px] font-bold text-[#8A6D4B]">Session Reward</p>
            <p className="text-xs text-[#5A432B] font-semibold mt-0.5">
              +30 XP per hour • Advances streak • Garden blooms 🌻
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
