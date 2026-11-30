import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Pin, Trash2, Plus, Edit2, Check, Sparkles, BookOpen } from 'lucide-react';

const PASTEL_COLORS = [
  { id: 'lavender', name: 'Lavender', bg: 'bg-[#F2EDFD]', border: 'border-[#C7B7EB]', washi: 'washi-tape-lavender' },
  { id: 'blush', name: 'Blush', bg: 'bg-[#FDF0F4]', border: 'border-[#F7C6D5]', washi: 'washi-tape-blush' },
  { id: 'cream', name: 'Cream', bg: 'bg-[#FAF7F0]', border: 'border-[#E4D3BA]', washi: 'washi-tape-cream' },
  { id: 'sage', name: 'Sage', bg: 'bg-[#F0F6F0]', border: 'border-[#B8D1B5]', washi: 'washi-tape-sage' },
  { id: 'butter', name: 'Butter', bg: 'bg-[#FEFCE8]', border: 'border-[#FBE46D]', washi: 'washi-tape-butter' },
  { id: 'peach', name: 'Peach', bg: 'bg-[#FFF3EC]', border: 'border-[#F8C3A8]', washi: 'washi-tape-peach' },
];

export const StickyNotesBoard = () => {
  const { 
    stickyNotes, addStickyNote, updateStickyNote, deleteStickyNote, 
    scratchpad, saveScratchpadText 
  } = useApp();

  const [selectedColor, setSelectedColor] = useState('lavender');
  const [newContent, setNewContent] = useState('');

  const handleCreateNote = async (e) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    await addStickyNote({
      content: newContent.trim(),
      color: selectedColor,
      pinned: false,
      x: 0,
      y: 0,
    });
    setNewContent('');
  };

  const getColorConfig = (colorId) => {
    return PASTEL_COLORS.find((c) => c.id === colorId) || PASTEL_COLORS[0];
  };

  // Pinned notes come first
  const sortedNotes = [...stickyNotes].sort((a, b) => {
    if (a.pinned === b.pinned) return 0;
    return a.pinned ? -1 : 1;
  });

  return (
    <div className="space-y-6">
      {/* Top Section: Quick Scratchpad (The "small place for me to write notes") & Creator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Quick Scratchpad Area */}
        <div className="lg:col-span-1 bg-[#FAF7F2] rounded-3xl p-5 border border-[#E8DEC8] shadow-paper flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif font-bold text-sm text-[#382819] flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#8A6D4B]" />
              <span>Quick Desk Scratchpad</span>
            </h3>
            <span className="text-[10px] text-[#8A6D4B] font-mono bg-white px-2 py-0.5 rounded-full border border-[#E8DEC8]">
              Auto-saves
            </span>
          </div>
          <p className="text-[11px] text-[#8A6D4B] mb-2 leading-tight">
            Jot down rapid thoughts, quick code snippets, questions, or random reminders right here:
          </p>
          <textarea
            value={scratchpad}
            onChange={(e) => saveScratchpadText(e.target.value)}
            placeholder="Type your quick notes here... it saves instantly as you type!"
            className="w-full flex-1 min-h-[160px] p-3 rounded-2xl bg-white border border-[#E8DEC8] text-xs font-mono focus:outline-none focus:border-cottage-lavender-400 leading-relaxed resize-none shadow-inner"
          />
        </div>

        {/* Create Sticky Note Box */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 border border-[#EFE5D3] shadow-paper flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-serif font-bold text-sm text-[#382819] flex items-center gap-2">
                <span>📌</span> Pin a Pastel Sticky Note
              </h3>
              {/* Color Picker Radio Chips */}
              <div className="flex items-center gap-1.5">
                {PASTEL_COLORS.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => setSelectedColor(col.id)}
                    className={`w-6 h-6 rounded-full border-2 transition-all ${col.bg} ${
                      selectedColor === col.id
                        ? 'border-[#48307D] scale-110 shadow-sm'
                        : 'border-[#CFBC9F]'
                    }`}
                    title={col.name}
                  />
                ))}
              </div>
            </div>

            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Write a cozy reminder, inspiring quote, or formula to remember..."
              rows={3}
              className="w-full p-3 rounded-2xl border border-[#E8DEC8] focus:border-cottage-lavender-400 focus:outline-none text-xs bg-[#FCFBF9] resize-none"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleCreateNote}
              disabled={!newContent.trim()}
              className="px-5 py-2 rounded-xl bg-cottage-lavender-500 hover:bg-cottage-lavender-600 disabled:opacity-50 text-white text-xs font-bold shadow-paper transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Stick on Board</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Notes Corkboard / Moodboard Grid */}
      <div className="bg-[#FAF5ED] rounded-3xl p-6 border-2 border-[#E8DEC8] paper-texture min-h-[380px]">
        <div className="flex items-center justify-between mb-4 border-b border-[#E8DEC8] pb-2">
          <div className="flex items-center gap-2">
            <span className="text-base">🌸</span>
            <h3 className="font-serif font-bold text-base text-[#382819]">
              Cottage Scrapbook Board
            </h3>
            <span className="text-xs text-[#8A6D4B]">
              ({stickyNotes.length} pinned reminders)
            </span>
          </div>
          <p className="text-[11px] text-[#8A6D4B] italic">
            "Plant gentle thoughts on your board"
          </p>
        </div>

        {stickyNotes.length === 0 ? (
          <div className="text-center py-12 text-[#8A6D4B]">
            <p className="text-sm font-serif">Your sticky notes board is empty.</p>
            <p className="text-xs mt-1">Add your first pastel note above!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {sortedNotes.map((note) => {
              const colorCfg = getColorConfig(note.color);
              return (
                <div
                  key={note.id}
                  className={`relative rounded-2xl p-4 border shadow-paper transition-all hover:scale-[1.01] hover:shadow-cottage flex flex-col justify-between ${colorCfg.bg} ${colorCfg.border}`}
                >
                  {/* Top Faux Washi Tape */}
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-white/70 border-b border-black/10 shadow-xs rotate-[-1deg]" />

                  {/* Header: Pin Button & Delete */}
                  <div className="flex items-center justify-between mb-2">
                    <button
                      onClick={() => updateStickyNote(note.id, { pinned: !note.pinned })}
                      className={`p-1 rounded-lg transition-all ${
                        note.pinned
                          ? 'text-[#D15F83] bg-white/70 shadow-xs'
                          : 'text-[#AC906D] hover:text-[#5A432B]'
                      }`}
                      title={note.pinned ? 'Unpin note' : 'Pin to top'}
                    >
                      <Pin className={`w-3.5 h-3.5 ${note.pinned ? 'fill-current' : ''}`} />
                    </button>

                    <div className="flex items-center gap-1">
                      {/* Color cycler */}
                      <div className="flex gap-1">
                        {PASTEL_COLORS.map((c) => (
                          <button
                            key={c.id}
                            onClick={() => updateStickyNote(note.id, { color: c.id })}
                            className={`w-3 h-3 rounded-full border ${c.bg} ${
                              note.color === c.id ? 'border-gray-800 scale-125' : 'border-gray-300'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        onClick={() => deleteStickyNote(note.id)}
                        className="p-1 text-[#AC906D] hover:text-red-500 rounded-lg ml-1"
                        title="Delete note"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Note Body (Editable in place) */}
                  <textarea
                    value={note.content}
                    onChange={(e) => updateStickyNote(note.id, { content: e.target.value })}
                    rows={4}
                    className="w-full bg-transparent border-0 focus:outline-none text-xs font-handwritten text-[#382819] resize-none leading-relaxed text-sm"
                  />

                  {/* Timestamp */}
                  <div className="text-[10px] text-[#AC906D] text-right pt-2 font-mono">
                    {note.updatedAt ? new Date(note.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
