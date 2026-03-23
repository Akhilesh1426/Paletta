import { useState } from 'react';
import { X, Trash2, Pencil } from 'lucide-react';
import type { SavedPalette } from '../types';

interface LibraryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  palettes: SavedPalette[];
  onDelete: (id: string) => void;
  onSelect: (palette: SavedPalette) => void;
  onRename: (id: string, newName: string) => void;
}

export default function LibraryDrawer({ isOpen, onClose, palettes, onDelete, onSelect, onRename }: LibraryDrawerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-[#161d1c]/40 backdrop-blur-sm z-40 transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-[#f4fbf9] shadow-2xl z-50 flex flex-col transform transition-transform border-l border-[#dde4e2]/50">
        <div className="p-6 flex items-center justify-between border-b border-[#dde4e2]">
          <h2 className="text-xl font-bold font-['Manrope'] tracking-tight text-[#161d1c]">My Library</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-[#e8efee] rounded-full transition-colors text-[#3c4a44]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {palettes.length === 0 ? (
            <div className="text-center text-[#6c7a74] mt-10">
              <p>Your library is empty.</p>
              <p className="text-sm mt-2">Generate and save a palette to see it here.</p>
            </div>
          ) : (
            palettes.map(palette => (
              <div 
                key={palette.id}
                className="group relative bg-[#ffffff] rounded-2xl p-5 shadow-[0_10px_30px_rgba(22,29,28,0.03)] border border-[#dde4e2]/30 hover:shadow-[0_15px_40px_rgba(22,29,28,0.06)] transition-all cursor-pointer"
                onClick={() => onSelect(palette)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    {editingId === palette.id ? (
                      <input 
                        value={editName}
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                        onChange={e => setEditName(e.target.value)}
                        onBlur={() => {
                          if (editName.trim()) onRename(palette.id, editName.trim());
                          setEditingId(null);
                        }}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            if (editName.trim()) onRename(palette.id, editName.trim());
                            setEditingId(null);
                          }
                        }}
                        className="font-['Manrope'] font-bold text-[#161d1c] tracking-tight bg-transparent border-b border-[#00bf98] px-0 py-0 focus:outline-none w-full"
                      />
                    ) : (
                      <div className="flex items-center gap-2 group/edit">
                        <h3 className="font-['Manrope'] font-bold text-[#161d1c] tracking-tight">
                          {palette.project_name || palette.palette_name}
                        </h3>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingId(palette.id);
                            setEditName(palette.project_name || palette.palette_name);
                          }} 
                          className="opacity-0 group-hover/edit:opacity-100 text-[#a0b7b3] hover:text-[#00bf98] transition-opacity"
                          title="Rename Project"
                        >
                          <Pencil size={12} strokeWidth={2.5} />
                        </button>
                      </div>
                    )}
                    <p className="text-xs text-[#6c7a74] mt-1 font-mono">
                      {new Date(palette.saved_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(palette.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-2 text-[#ba1a1a] bg-[#ffdad6]/50 hover:bg-[#ffdad6] rounded-full transition-all"
                    title="Delete Palette"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Swatch Strip */}
                <div className="flex h-12 rounded-lg overflow-hidden mb-4">
                  {palette.colors.map((color, i) => (
                    <div key={i} className="flex-1" style={{ backgroundColor: color.hex }} title={color.name} />
                  ))}
                </div>

                <div className="bg-[#f4fbf9] p-3 rounded-lg border border-[#dde4e2]/50">
                  <p className="text-xs font-medium text-[#3c4a44] uppercase tracking-wider mb-1">Prompt</p>
                  <p className="text-sm text-[#161d1c] line-clamp-2 leading-relaxed">"{palette.user_prompt}"</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
