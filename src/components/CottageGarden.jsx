import React from 'react';
import { useApp } from '../contexts/AppContext';
import { COMPANIONS } from '../utils/companionData';
import { Sun, CloudRain, Sparkles, Flame, CheckCircle, RefreshCw, Heart } from 'lucide-react';

export const CottageGarden = () => {
  const { garden, toggleGardenMode, progress, tasks, companion } = useApp();
  const activeCompData = COMPANIONS[companion.activeCompanion] || COMPANIONS.cat1;

  const completedCount = tasks.filter((t) => t.completed).length;
  const isSunny = garden.mode === 'sunny';

  const unlockables = [
    { id: 'daisies', name: 'White Daisies', icon: '🌼', req: 'Level 1', unlocked: progress.level >= 1 },
    { id: 'butterflies', name: 'Sunbeam Butterflies', icon: '🦋', req: 'Level 2', unlocked: progress.level >= 2 },
    { id: 'lavender_patch', name: 'Fragrant Lavender', icon: '🪻', req: 'Level 2', unlocked: progress.level >= 2 },
    { id: 'fireflies', name: 'Night Fireflies', icon: '✨', req: '3-Day Streak', unlocked: progress.streak >= 3 },
    { id: 'stone_birdbath', name: 'Mossy Birdbath', icon: '🐦', req: 'Level 3', unlocked: progress.level >= 3 },
    { id: 'rose_arbor', name: 'Wild Rose Trellis', icon: '🌹', req: 'Level 5', unlocked: progress.level >= 5 },
  ];

  return (
    <div className="space-y-6">
      {/* Garden Overview Bar */}
      <div className="bg-white rounded-3xl p-6 border border-[#EFE5D3] shadow-cottage flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cottage-lavender-600 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Living Ecosystem</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#382819]">
            The Cottage Haven & Meadow
          </h2>
          <p className="text-xs text-[#8A6D4B] mt-0.5">
            Your daily focus waters this garden. Blossom count grows with every completed task! 🌸
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleGardenMode}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all shadow-paper border ${
              isSunny
                ? 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                : 'bg-indigo-50 text-indigo-900 border-indigo-200 hover:bg-indigo-100'
            }`}
          >
            {isSunny ? (
              <>
                <Sun className="w-4 h-4 text-amber-500 fill-amber-400" />
                <span>Switch to Cozy Rain Mode 🌧️</span>
              </>
            ) : (
              <>
                <CloudRain className="w-4 h-4 text-indigo-400" />
                <span>Switch to Sunny Meadow Mode ☀️</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Visual Garden Card */}
      <div
        className={`relative w-full rounded-3xl p-8 border-2 transition-all duration-700 min-h-[380px] overflow-hidden shadow-polaroid ${
          isSunny
            ? 'bg-gradient-to-b from-[#FEFCE8]/80 via-[#F7F5FC]/90 to-[#E5EDE4] border-[#E8DEC8]'
            : 'bg-gradient-to-b from-[#E6DCCE]/90 via-[#DDD4F5]/60 to-[#CEDBCC] border-[#CFBC9F]'
        }`}
      >
        {/* Animated Rain Drops if Rainy */}
        {!isSunny && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(24)].map((_, i) => (
              <div
                key={i}
                className="absolute w-[1.5px] h-8 bg-indigo-300/40 animate-rain"
                style={{
                  left: `${(i * 4.2) % 100}%`,
                  top: `${(i * 15) % 100}%`,
                  animationDelay: `${(i * 0.12)}s`,
                  animationDuration: `${0.9 + (i % 5) * 0.2}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Animated Butterflies if Sunny */}
        {isSunny && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-12 left-1/4 animate-butterfly text-xl opacity-80">
              🦋
            </div>
            <div className="absolute top-20 right-1/3 animate-butterfly text-lg opacity-75" style={{ animationDelay: '1.8s' }}>
              🦋
            </div>
          </div>
        )}

        {/* Animated Fireflies if Streak >= 3 */}
        {progress.streak >= 3 && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-amber-300 animate-firefly"
                style={{
                  left: `${15 + (i * 12)}%`,
                  top: `${20 + (i * 8)}%`,
                  animationDelay: `${i * 0.4}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Garden Content / Cottage Scene */}
        <div className="relative z-10 flex flex-col justify-between h-full space-y-8">
          {/* Sky & Atmosphere Header */}
          <div className="flex items-center justify-between">
            <div className="bg-white/85 backdrop-blur-xs px-4 py-2 rounded-2xl border border-white/60 shadow-sm flex items-center gap-2">
              <span className="text-xl">{isSunny ? '☀️' : '🌧️'}</span>
              <div>
                <p className="text-xs font-bold text-[#382819]">
                  {isSunny ? 'Morning Sunlight in the Meadow' : 'Gentle Afternoon Cottage Rain'}
                </p>
                <p className="text-[11px] text-[#8A6D4B]">
                  {isSunny
                    ? 'Warm beams pouring over lavender & wildflowers'
                    : 'Patter on wooden shingles • Tea is steeping on the stove'}
                </p>
              </div>
            </div>

            <div className="bg-white/85 backdrop-blur-xs px-3.5 py-1.5 rounded-2xl border border-white/60 shadow-sm flex items-center gap-2">
              <span className="text-sm">🌸</span>
              <span className="text-xs font-bold text-[#5A432B]">
                {10 + completedCount * 3} Wildflowers Bloomed
              </span>
            </div>
          </div>

          {/* Cottage Centerpiece Scene */}
          <div className="flex flex-col md:flex-row items-center justify-around gap-6 py-4">
            {/* Companion in Garden */}
            <div className="text-center group">
              <div className="relative inline-block">
                <div className="w-28 h-28 rounded-3xl bg-white/70 backdrop-blur-xs border-2 border-white/80 p-2 shadow-cottage flex items-center justify-center animate-cottage-float">
                  <img
                    src={activeCompData.image}
                    alt={activeCompData.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                {/* Speech Cloud */}
                <div className="absolute -top-10 -right-8 bg-white px-3 py-1.5 rounded-2xl border border-[#E8DEC8] shadow-paper text-[11px] font-bold text-[#48307D] whitespace-nowrap">
                  {isSunny ? 'Basking in the sun! 🌻' : 'Cozy tea time 🍵'}
                </div>
              </div>
              <p className="text-xs font-bold text-[#382819] mt-2 font-serif">
                {activeCompData.name} the Companion
              </p>
            </div>

            {/* Cozy Cottage Elements */}
            <div className="bg-white/80 backdrop-blur-xs rounded-3xl p-5 border border-white/80 max-w-md shadow-paper space-y-3">
              <h4 className="font-serif font-bold text-sm text-[#382819] flex items-center gap-1.5">
                <span>🏡</span> Cottage Sanctuary State
              </h4>
              <p className="text-xs text-[#5A432B] leading-relaxed">
                {isSunny
                  ? "Your steady dedication fills the garden with radiant light. The bees and butterflies are visiting the newly opened lavender blossoms!"
                  : "Gentle rain is nourishing the soil. Take a deep breath, brew some herbal tea, and gently tend to what matters most. No harsh pressure here."}
              </p>

              {!isSunny && (
                <div className="pt-1 border-t border-[#E8DEC8]">
                  <p className="text-[11px] text-[#8A6D4B] italic">
                    Missed a goal? Reschedule gently below without penalty:
                  </p>
                  <button
                    onClick={() => alert("All pending tasks rescheduled gently for today at your own pace! 🌱")}
                    className="mt-1.5 px-3 py-1.5 rounded-xl bg-cottage-sage-100 hover:bg-cottage-sage-200 text-cottage-sage-700 text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Reschedule Pending Tasks Gently</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Garden Flora Meadow Strip */}
          <div className="bg-white/60 backdrop-blur-xs rounded-2xl p-3 border border-white/60 flex flex-wrap items-center justify-around gap-2 text-2xl">
            <span>🌿</span>
            <span>🌸</span>
            <span>🌼</span>
            <span>🪻</span>
            <span>🌷</span>
            <span>🌻</span>
            <span>🍓</span>
            <span>🍄</span>
            <span>🪻</span>
            <span>🌼</span>
            <span>🌸</span>
            <span>🌿</span>
          </div>
        </div>
      </div>

      {/* Unlocked Garden Curios & Decorations */}
      <div className="bg-white rounded-3xl p-6 border border-[#EFE5D3] shadow-cottage">
        <h3 className="font-serif font-bold text-base text-[#382819] mb-1 flex items-center gap-2">
          <span>🌾</span> Garden Curios & Unlocked Flora
        </h3>
        <p className="text-xs text-[#8A6D4B] mb-4">
          Higher streaks and study XP unlock rare vintage botanical elements for your cottage haven:
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {unlockables.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl p-3 border text-center transition-all ${
                item.unlocked
                  ? 'bg-cottage-cream-50 border-cottage-sage-300 shadow-sm'
                  : 'bg-[#FAF7F2] border-[#E8DEC8] opacity-50'
              }`}
            >
              <div className="text-3xl mb-1">{item.icon}</div>
              <p className="text-xs font-bold text-[#382819]">{item.name}</p>
              <span
                className={`text-[10px] font-semibold mt-1 inline-block px-2 py-0.5 rounded-full ${
                  item.unlocked
                    ? 'bg-cottage-sage-100 text-cottage-sage-700 font-bold'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {item.unlocked ? 'Unlocked ✨' : item.req}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
