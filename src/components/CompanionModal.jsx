import React from 'react';
import { useApp } from '../contexts/AppContext';
import {
  COMPANIONS,
  COMPANION_BASE_SIZE,
  COMPANION_SCALE_MIN,
  COMPANION_SCALE_MAX,
  COMPANION_SIZE_PRESETS,
  clampCompanionScale,
} from '../utils/companionData';
import { X, Check, Sparkles, MessageCircle, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

export const CompanionModal = ({ isOpen, onClose }) => {
  const { companion, setActiveCompanion, setCompanionScale } = useApp();

  if (!isOpen) return null;

  const currentScale = clampCompanionScale(companion.scale ?? 1);
  const currentPx = Math.round(COMPANION_BASE_SIZE * currentScale);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs select-none animate-in fade-in duration-200">
      <div className="bg-[#FAF7F2] rounded-3xl max-w-2xl w-full border-2 border-[#E8DEC8] shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-[#AC906D] hover:text-[#382819] hover:bg-[#F5EFE4] transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cottage-lavender-600 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Select Your Cottage Companion</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#382819]">
            The Four Cottage Companions
          </h2>
          <p className="text-xs text-[#8A6D4B] mt-0.5">
            Choose your desktop productivity friend. Each has authentic personality, quotes, and cheers!
          </p>
        </div>

        {/* Companions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.values(COMPANIONS).map((comp) => {
            const isSelected = companion.activeCompanion === comp.id;

            return (
              <div
                key={comp.id}
                onClick={() => {
                  setActiveCompanion(comp.id);
                  onClose();
                }}
                className={`rounded-3xl p-5 border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-cottage-lavender-500 shadow-cottage scale-[1.01]'
                    : 'bg-white/80 border-[#EFE5D3] hover:border-cottage-lavender-300 hover:bg-white shadow-paper'
                }`}
              >
                {/* Active check pill */}
                {isSelected && (
                  <div className="absolute top-4 right-4 bg-cottage-lavender-500 text-white p-1 rounded-full shadow-xs">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}

                <div>
                  {/* Animal Artwork Preview */}
                  <div className="w-24 h-24 mx-auto mb-3 rounded-2xl bg-[#FCFBF9] border border-[#E8DEC8] p-2 flex items-center justify-center shadow-inner overflow-hidden">
                    <img
                      src={comp.image}
                      alt={comp.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  <h3 className="font-serif font-bold text-base text-[#382819] text-center">
                    {comp.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-cottage-lavender-600 text-center mb-2">
                    {comp.title}
                  </p>

                  <p className="text-xs text-[#7A543A] leading-relaxed mb-3">
                    {comp.description}
                  </p>
                </div>

                {/* Sample Speech Bubble */}
                <div className="bg-[#FAF7F2] p-2.5 rounded-2xl border border-[#EFE5D3] text-[11px] text-[#48307D] font-medium flex items-start gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-[#AC906D] flex-shrink-0 mt-0.5" />
                  <span className="italic">"{comp.quotes.idle[0]}"</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Companion Size Controls */}
        <div className="mt-5 p-4 rounded-3xl bg-white border-2 border-[#EFE5D3] shadow-paper">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h4 className="font-serif font-bold text-sm text-[#382819]">
                Floating Pet Size
              </h4>
              <p className="text-[11px] text-[#8A6D4B]">
                Resize your desktop animal ({currentPx}×{currentPx} px) — you can also scroll or drag its corner!
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2.5 py-1 rounded-full bg-cottage-lavender-100 text-[#48307D] text-xs font-bold border border-cottage-lavender-200">
                {Math.round(currentScale * 100)}%
              </span>
              {currentScale !== 1 && (
                <button
                  onClick={() => setCompanionScale(1)}
                  className="p-1.5 rounded-full text-[#8A6D4B] hover:text-[#382819] hover:bg-[#FAF7F2] transition-all"
                  title="Reset to 100%"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <ZoomOut className="w-4 h-4 text-[#8A6D4B] flex-shrink-0" />
            <input
              type="range"
              min={COMPANION_SCALE_MIN}
              max={COMPANION_SCALE_MAX}
              step={0.05}
              value={currentScale}
              onChange={(e) => setCompanionScale(parseFloat(e.target.value))}
              aria-label="Floating pet size"
              className="w-full accent-[#8D6EE2] cursor-pointer"
            />
            <ZoomIn className="w-4 h-4 text-[#8A6D4B] flex-shrink-0" />
          </div>

          <div className="flex flex-wrap gap-2">
            {COMPANION_SIZE_PRESETS.map((preset) => {
              const isCurrent = Math.abs(currentScale - preset.scale) < 0.03;
              return (
                <button
                  key={preset.label}
                  onClick={() => setCompanionScale(preset.scale)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                    isCurrent
                      ? 'bg-cottage-lavender-500 text-white border-cottage-lavender-500 shadow-xs'
                      : 'bg-[#FAF7F2] text-[#7A543A] border-[#E8DEC8] hover:border-cottage-lavender-300'
                  }`}
                >
                  {preset.label} ({Math.round(preset.scale * 100)}%)
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer info note */}
        <div className="mt-5 text-center text-[11px] text-[#8A6D4B]">
          🐾 Note: If you leave tasks ignored for 3-4 days, Sir Quacks-a-Lot (Duck with knife) will automatically visit you with urgent reminders! 🐥🔪
        </div>
      </div>
    </div>
  );
};
