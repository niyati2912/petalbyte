import React, { useState, useEffect, useRef } from 'react';
import { COMPANIONS } from '../utils/companionData';
import { MessageSquare, ExternalLink, X, RefreshCw, Heart, Sparkles } from 'lucide-react';

const API_BASE = window.location.protocol === 'file:' ? 'http://localhost:5000/api' : '/api';

export const FloatingCompanionApp = () => {
  const [activeCompanionId, setActiveCompanionId] = useState('cat1');
  const [mood, setMood] = useState('idle');
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [threatLevel, setThreatLevel] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [tasksCount, setTasksCount] = useState(0);

  // Dragging state
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  // Fetch initial companion state & setup listeners
  useEffect(() => {
    fetch(`${API_BASE}/companion`)
      .then((res) => res.json())
      .then((data) => {
        if (data.activeCompanion) setActiveCompanionId(data.activeCompanion);
        if (data.mood) setMood(data.mood);
        if (typeof data.threatLevel === 'number') setThreatLevel(data.threatLevel);
      })
      .catch(() => {});

    fetch(`${API_BASE}/tasks`)
      .then((res) => res.json())
      .then((tasks) => {
        const pending = tasks.filter((t) => !t.completed).length;
        setTasksCount(pending);
        if (pending >= 3) {
          setThreatLevel(3);
        }
      })
      .catch(() => {});

    // Listen to IPC state updates from main / dashboard
    if (window.companionAPI?.onStateUpdate) {
      const unsub = window.companionAPI.onStateUpdate((data) => {
        if (data.activeCompanion) setActiveCompanionId(data.activeCompanion);
        if (data.mood) setMood(data.mood);
        if (data.tasks) {
          const pending = data.tasks.filter((t) => !t.completed).length;
          setTasksCount(pending);
          if (pending >= 3) setThreatLevel(3);
          else setThreatLevel(0);
        }
      });
      return unsub;
    }
  }, []);

  // Cycle quotes periodically
  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((prev) => prev + 1);
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  // Determine current active companion artwork & quote
  // If threatLevel >= 3 (tasks ignored 3+ days), the duck with knife takes charge!
  const effectiveCompanionId = threatLevel >= 3 ? 'duck' : activeCompanionId;
  const companionData = COMPANIONS[effectiveCompanionId] || COMPANIONS.cat1;

  const currentQuotesList =
    threatLevel >= 3
      ? companionData.quotes.urgent
      : companionData.quotes[mood] || companionData.quotes.idle;
  const currentQuote = currentQuotesList[quoteIndex % currentQuotesList.length];

  // Window drag handlers
  const handleMouseDown = (e) => {
    // Only drag on left click and not on control buttons
    if (e.button !== 0 || e.target.closest('button')) return;
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.screenX, y: e.screenY };

    const handleMouseMove = (moveEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = moveEvent.screenX - dragStartRef.current.x;
      const deltaY = moveEvent.screenY - dragStartRef.current.y;
      dragStartRef.current = { x: moveEvent.screenX, y: moveEvent.screenY };

      if (window.companionAPI?.moveWindow) {
        window.companionAPI.moveWindow(deltaX, deltaY);
      }
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handlePet = () => {
    setShowHearts(true);
    setQuoteIndex((prev) => prev + 1);
    setTimeout(() => setShowHearts(false), 2000);
  };

  const cycleCompanion = () => {
    const keys = Object.keys(COMPANIONS);
    const nextIdx = (keys.indexOf(activeCompanionId) + 1) % keys.length;
    const nextId = keys[nextIdx];
    setActiveCompanionId(nextId);
    if (window.companionAPI?.sendStateUpdate) {
      window.companionAPI.sendStateUpdate({ activeCompanion: nextId });
    }
  };

  return (
    <div
      onMouseDown={handleMouseDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full h-full p-4 flex flex-col items-center justify-end select-none cursor-grab active:cursor-grabbing relative overflow-visible bg-transparent font-cottage"
      style={{ userSelect: 'none' }}
    >
      {/* Floating Hearts Animation when petted */}
      {showHearts && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-2xl flex gap-2 animate-bounce">
          <span>💖</span>
          <span>🌸</span>
          <span>✨</span>
        </div>
      )}

      {/* Speech Bubble */}
      <div className="relative mb-3 max-w-[280px] w-full">
        <div
          className={`px-4 py-2.5 rounded-2xl border shadow-xl backdrop-blur-md transition-all duration-300 relative ${
            threatLevel >= 3
              ? 'bg-gradient-to-r from-red-50 to-amber-50 border-red-300 text-red-900 font-bold'
              : 'bg-white/95 border-cottage-lavender-200 text-[#48307D]'
          }`}
        >
          {/* Urgent Badge if duck with knife */}
          {threatLevel >= 3 && (
            <div className="text-[10px] uppercase font-mono tracking-wider text-red-600 mb-0.5 flex items-center gap-1">
              <span>⚠️</span>
              <span>ACCOUNTABILITY ENFORCEMENT</span>
            </div>
          )}

          <p className="text-xs leading-snug font-medium">
            {currentQuote}
          </p>

          {/* Speech Bubble Arrow pointing down to character */}
          <div
            className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 border-b border-r ${
              threatLevel >= 3 ? 'bg-amber-50 border-red-300' : 'bg-white border-cottage-lavender-200'
            }`}
          />
        </div>
      </div>

      {/* Character Image & Hover Controls */}
      <div className="relative group flex flex-col items-center">
        {/* Hover Mini Toolbar */}
        <div
          className={`absolute -top-7 flex items-center gap-1 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-cottage-lavender-200 shadow-md transition-opacity duration-200 ${
            isHovered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <button
            onClick={handlePet}
            className="p-1 hover:text-pink-500 rounded-full transition-all text-xs"
            title="Pet Companion"
          >
            <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400" />
          </button>
          <button
            onClick={cycleCompanion}
            className="p-1 hover:text-purple-600 rounded-full transition-all text-xs"
            title="Switch Companion"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cottage-lavender-600" />
          </button>
          <button
            onClick={() => window.companionAPI?.openDashboard()}
            className="p-1 hover:text-blue-600 rounded-full transition-all text-xs"
            title="Open Purrfect Dashboard"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#5A432B]" />
          </button>
          <button
            onClick={() => window.companionAPI?.closeCompanion()}
            className="p-1 hover:text-red-600 rounded-full transition-all text-xs"
            title="Hide Companion"
          >
            <X className="w-3.5 h-3.5 text-gray-500" />
          </button>
        </div>

        {/* The Animal Character - Subtle Bobbing & Authentic Proportions */}
        <div
          onClick={handlePet}
          className="w-44 h-44 flex items-center justify-center animate-cottage-float transition-transform duration-200 hover:scale-105"
        >
          <img
            src={companionData.image}
            alt={companionData.name}
            className="max-w-full max-h-full object-contain filter drop-shadow-[0_8px_16px_rgba(72,48,125,0.25)]"
            draggable={false}
          />
        </div>

        {/* Small Shadow on Desk */}
        <div className="w-24 h-3 bg-black/15 rounded-full blur-[2px] mt-[-8px]" />
      </div>
    </div>
  );
};
