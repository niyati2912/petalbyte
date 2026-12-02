import React, { useState, useEffect, useRef } from 'react';
import {
  COMPANIONS,
  COMPANION_BASE_SIZE,
  COMPANION_SCALE_STEP,
  clampCompanionScale,
} from '../utils/companionData';
import { ExternalLink, X, RefreshCw, Heart, ZoomIn, ZoomOut, MoveDiagonal2 } from 'lucide-react';

const API_BASE = window.location.protocol === 'file:' ? 'http://localhost:5000/api' : '/api';

export const FloatingCompanionApp = () => {
  const [activeCompanionId, setActiveCompanionId] = useState('cat1');
  const [mood, setMood] = useState('idle');
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [threatLevel, setThreatLevel] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [tasksCount, setTasksCount] = useState(0);
  const [scale, setScale] = useState(1);
  const [isResizing, setIsResizing] = useState(false);
  const [showSizeBadge, setShowSizeBadge] = useState(false);

  // Dragging & resizing refs
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const scaleRef = useRef(1);
  const persistTimerRef = useRef(null);
  const badgeTimerRef = useRef(null);
  const messageTimerRef = useRef(null);
  const heartsTimerRef = useRef(null);

  const persistScale = (nextScale, immediate = false) => {
    if (persistTimerRef.current) clearTimeout(persistTimerRef.current);
    const save = () => {
      fetch(`${API_BASE}/companion`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scale: nextScale }),
      }).catch(() => {});
    };
    if (immediate) {
      save();
    } else {
      persistTimerRef.current = setTimeout(save, 250);
    }
  };

  const applyScale = (nextScale, { persist = true, immediate = false } = {}) => {
    const clamped = clampCompanionScale(nextScale);
    scaleRef.current = clamped;
    setScale(clamped);
    setShowSizeBadge(true);
    if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);
    badgeTimerRef.current = setTimeout(() => setShowSizeBadge(false), 1200);

    if (window.companionAPI?.setScale) {
      window.companionAPI.setScale(clamped);
    }
    if (persist) {
      persistScale(clamped, immediate);
    }
  };

  // Fetch initial companion state & setup listeners
  useEffect(() => {
    fetch(`${API_BASE}/companion`)
      .then((res) => res.json())
      .then((data) => {
        if (data.activeCompanion) setActiveCompanionId(data.activeCompanion);
        if (data.mood) setMood(data.mood);
        if (typeof data.threatLevel === 'number') setThreatLevel(data.threatLevel);
        if (typeof data.scale === 'number') {
          const initialScale = clampCompanionScale(data.scale);
          scaleRef.current = initialScale;
          setScale(initialScale);
          window.companionAPI?.setScale?.(initialScale);
        }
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
        if (typeof data.scale === 'number') {
          const next = clampCompanionScale(data.scale);
          scaleRef.current = next;
          setScale(next);
        }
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

  useEffect(() => {
    return () => {
      if (persistTimerRef.current) clearTimeout(persistTimerRef.current);
      if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);
      if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
      if (heartsTimerRef.current) clearTimeout(heartsTimerRef.current);
    };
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
    // Only drag on left click and not on control buttons or resize handle
    if (e.button !== 0 || e.target.closest('button') || e.target.closest('[data-resize-handle="true"]')) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartRef.current = { x: e.screenX, y: e.screenY };

    const handleMouseMove = (moveEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = moveEvent.screenX - dragStartRef.current.x;
      const deltaY = moveEvent.screenY - dragStartRef.current.y;
      if (Math.abs(deltaX) > 2 || Math.abs(deltaY) > 2) {
        didDragRef.current = true;
      }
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

  // Drag-to-resize handler from corner grip
  const handleResizeMouseDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    const startX = e.screenX;
    const startY = e.screenY;
    const startScale = scaleRef.current;

    const handleMouseMove = (moveEvent) => {
      const dx = moveEvent.screenX - startX;
      const dy = moveEvent.screenY - startY;
      const delta = (dx + dy) / 160;
      applyScale(startScale + delta, { persist: false });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      persistScale(scaleRef.current, true);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleWheelResize = (e) => {
    e.preventDefault();
    const step = e.deltaY < 0 ? 0.08 : -0.08;
    applyScale(scaleRef.current + step, { persist: true, immediate: false });
  };

  const handlePet = (e) => {
    if (e && didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    setShowHearts(true);
    if (heartsTimerRef.current) clearTimeout(heartsTimerRef.current);
    heartsTimerRef.current = setTimeout(() => setShowHearts(false), 2000);

    setQuoteIndex((prev) => prev + 1);
    setShowMessage(true);
    if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
    messageTimerRef.current = setTimeout(() => setShowMessage(false), 6000);
  };

  const dismissMessage = (e) => {
    e.stopPropagation();
    if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
    setShowMessage(false);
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

  const spritePx = Math.round(COMPANION_BASE_SIZE * scale);
  const shadowWidth = Math.round(96 * scale);
  const shadowHeight = Math.max(8, Math.round(12 * scale));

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

      {/* Speech Bubble (shown only when clicked, auto-hides after 6s) */}
      {showMessage && (
        <div className="relative mb-4 max-w-[300px] w-full">
          <div
            className={`px-4 py-2.5 pr-7 rounded-2xl border shadow-xl backdrop-blur-md transition-all duration-300 relative ${
              threatLevel >= 3
                ? 'bg-gradient-to-r from-red-50 to-amber-50 border-red-300 text-red-900 font-bold'
                : 'bg-white/95 border-cottage-lavender-200 text-[#48307D]'
            }`}
          >
            <button
              onClick={dismissMessage}
              className="absolute top-1.5 right-1.5 p-0.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-black/5 transition-colors"
              title="Close message"
            >
              <X className="w-3 h-3" />
            </button>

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
      )}

      {/* Character Image & Hover Controls */}
      <div className="relative group flex flex-col items-center">
        {/* Hover Mini Toolbar */}
        <div
          className={`absolute -top-8 flex items-center gap-0.5 whitespace-nowrap bg-white/95 backdrop-blur-md px-2 py-1 rounded-full border border-cottage-lavender-200 shadow-md transition-opacity duration-200 z-10 ${
            isHovered || isResizing ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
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
          <div className="w-px h-3.5 bg-cottage-lavender-200 mx-0.5" />
          <button
            onClick={() => applyScale(scaleRef.current - COMPANION_SCALE_STEP, { persist: true, immediate: true })}
            className="p-1 hover:text-purple-700 rounded-full transition-all text-xs"
            title="Shrink Companion"
          >
            <ZoomOut className="w-3.5 h-3.5 text-[#5A432B]" />
          </button>
          <button
            onClick={() => applyScale(1, { persist: true, immediate: true })}
            className="px-1 text-[10px] font-bold text-[#48307D] hover:text-purple-700 rounded transition-all"
            title="Reset Size to 100%"
          >
            {Math.round(scale * 100)}%
          </button>
          <button
            onClick={() => applyScale(scaleRef.current + COMPANION_SCALE_STEP, { persist: true, immediate: true })}
            className="p-1 hover:text-purple-700 rounded-full transition-all text-xs"
            title="Enlarge Companion"
          >
            <ZoomIn className="w-3.5 h-3.5 text-[#5A432B]" />
          </button>
          <div className="w-px h-3.5 bg-cottage-lavender-200 mx-0.5" />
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

        {/* Live Size Pill while scrolling/dragging */}
        {showSizeBadge && (
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 z-20 px-2 py-0.5 rounded-full bg-[#48307D]/90 text-white text-[10px] font-bold shadow-md pointer-events-none">
            {Math.round(scale * 100)}%
          </div>
        )}

        {/* The Animal Character - Resizable & Subtle Bobbing */}
        <div
          onClick={handlePet}
          onWheel={handleWheelResize}
          style={{ width: `${spritePx}px`, height: `${spritePx}px` }}
          className="relative flex items-center justify-center animate-cottage-float transition-[width,height] duration-75"
          title="Drag to move • Scroll or drag corner to resize"
        >
          <img
            src={companionData.image}
            alt={companionData.name}
            style={{ imageRendering: effectiveCompanionId === 'capybara' ? 'pixelated' : 'auto' }}
            className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(72,48,125,0.25)] transition-transform duration-200 hover:scale-105"
            draggable={false}
          />

          {/* Corner Drag-to-Resize Handle */}
          <div
            data-resize-handle="true"
            onMouseDown={handleResizeMouseDown}
            title="Drag to resize pet"
            className={`absolute bottom-1 right-1 w-6 h-6 rounded-full bg-white/90 border border-cottage-lavender-300 shadow-md flex items-center justify-center cursor-nwse-resize transition-opacity duration-200 hover:bg-cottage-lavender-50 ${
              isHovered || isResizing ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            <MoveDiagonal2 className="w-3.5 h-3.5 text-[#48307D]" />
          </div>
        </div>

        {/* Small Shadow on Desk */}
        <div
          style={{ width: `${shadowWidth}px`, height: `${shadowHeight}px` }}
          className="bg-black/15 rounded-full blur-[2px] mt-[-8px] transition-all duration-75"
        />
      </div>
    </div>
  );
};
