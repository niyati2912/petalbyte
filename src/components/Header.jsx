import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { COMPANIONS } from '../utils/companionData';
import { 
  Sun, Moon, CloudRain, Flame, Sparkles, ExternalLink, 
  Database, HardDrive, CheckCircle2, AlertTriangle, Clock
} from 'lucide-react';

export const Header = ({ onOpenCompanionModal, currentTab, setCurrentTab }) => {
  const { companion, progress, garden, toggleGardenMode, storageStatus, tasks } = useApp();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeCompData = COMPANIONS[companion.activeCompanion] || COMPANIONS.cat1;

  // Format date and time beautifully
  const formattedDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const toggleFloatingPet = () => {
    if (window.electronAPI?.toggleCompanion) {
      window.electronAPI.toggleCompanion();
    }
  };

  const overdueCount = tasks.filter((t) => !t.completed).length;

  return (
    <header className="bg-[#FCFBF9] border-b border-[#EFE5D3] px-6 py-3.5 shadow-sm select-none">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left: App Branding & Live Date Time */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-cottage-lavender-100 border border-cottage-lavender-300 flex items-center justify-center shadow-paper overflow-hidden">
              <img
                src={activeCompData.image}
                alt={activeCompData.name}
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-bold text-xl text-[#382819] tracking-tight">
                  Purrfect
                </h1>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-cottage-lavender-100 text-cottage-lavender-600 border border-cottage-lavender-200">
                  Cottagecore
                </span>
              </div>
              <p className="text-xs text-[#8A6D4B] font-medium flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-[#AC906D]" />
                <span>{formattedDate}</span>
                <span className="text-[#CFBC9F]">•</span>
                <span className="font-mono font-semibold text-[#5A432B]">{formattedTime}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Center: Navigation Tabs */}
        <nav className="flex items-center bg-[#F5EFE4] p-1 rounded-2xl border border-[#E4D3BA] shadow-inner">
          {[
            { id: 'tasks', label: "Today's Tasks", badge: tasks.filter(t => !t.completed).length },
            { id: 'goals', label: 'Long-Term Goals' },
            { id: 'notes', label: 'Sticky Notes & Notes' },
            { id: 'garden', label: 'Cottage Garden' },
            { id: 'timer', label: 'Study Timer' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                currentTab === tab.id
                  ? 'bg-white text-[#48307D] shadow-paper font-bold'
                  : 'text-[#7A543A] hover:text-[#382819] hover:bg-[#FAF7F2]'
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.badge === 'number' && tab.badge > 0 && (
                <span className="w-4 h-4 rounded-full bg-cottage-blush-400 text-white text-[10px] flex items-center justify-center font-bold">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Right: Gamification Badges, Weather Toggle & Companion Pill */}
        <div className="flex items-center gap-2.5">
          {/* Streak & XP Badge */}
          <div className="flex items-center gap-2 bg-[#F5EFE4] px-3 py-1.5 rounded-2xl border border-[#E4D3BA]">
            <div className="flex items-center gap-1 text-xs font-bold text-[#D15F83]">
              <Flame className="w-3.5 h-3.5 fill-[#D15F83]" />
              <span>{progress.streak}d streak</span>
            </div>
            <div className="w-px h-3.5 bg-[#CFBC9F]" />
            <div className="flex items-center gap-1 text-xs font-bold text-cottage-lavender-600">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Lv.{progress.level} ({progress.xp} XP)</span>
            </div>
          </div>

          {/* Garden Mode Toggle Button */}
          <button
            onClick={toggleGardenMode}
            title={`Garden Atmosphere: ${garden.mode === 'sunny' ? 'Sunny Meadow' : 'Cozy Rain'}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border text-xs font-semibold transition-all duration-200 shadow-paper bg-white hover:bg-cottage-cream-100 border-[#E4D3BA]"
          >
            {garden.mode === 'sunny' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                <span className="text-[#7A543A] hidden sm:inline">Sunny Meadow</span>
              </>
            ) : (
              <>
                <CloudRain className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-[#48307D] hidden sm:inline">Cozy Rain</span>
              </>
            )}
          </button>

          {/* Toggle Floating Desktop Companion Window */}
          <button
            onClick={toggleFloatingPet}
            title="Toggle Floating Pet on Desktop (Always-on-top)"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border text-xs font-semibold transition-all duration-200 shadow-paper bg-cottage-lavender-50 border-cottage-lavender-200 text-cottage-lavender-800 hover:bg-cottage-lavender-100"
          >
            <span className="text-sm">🐾</span>
            <span className="hidden sm:inline">Desktop Pet</span>
          </button>

          {/* Companion Switcher Pill */}
          <button
            onClick={onOpenCompanionModal}
            className="flex items-center gap-2 px-2.5 py-1 rounded-2xl border border-cottage-blush-200 bg-cottage-blush-50 hover:bg-cottage-blush-100 text-xs font-semibold text-[#5A432B] shadow-paper transition-all"
            title="Switch Companion"
          >
            <img
              src={activeCompData.image}
              alt={activeCompData.name}
              className="w-5 h-5 object-contain"
            />
            <span className="font-bold">{activeCompData.name}</span>
            <span className="text-[10px] text-[#A790DD]">▾</span>
          </button>

          {/* Storage Status indicator */}
          <div
            className="flex items-center gap-1 px-2.5 py-1 rounded-2xl border text-[11px] font-semibold bg-[#FAF5ED] border-[#E8DEC8] text-[#8A6D4B]"
            title={storageStatus === 'mongodb' ? 'Connected to MongoDB Atlas' : 'Offline Local Storage (server/data/store.json)'}
          >
            {storageStatus === 'mongodb' ? (
              <>
                <Database className="w-3 h-3 text-emerald-600" />
                <span className="text-emerald-700 font-bold hidden md:inline">Atlas</span>
              </>
            ) : (
              <>
                <HardDrive className="w-3 h-3 text-cottage-sage-500" />
                <span className="text-cottage-sage-700 hidden md:inline">Local</span>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
