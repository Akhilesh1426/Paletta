import type { PaletteData } from '../types';
import Swatch from './Swatch';
import { Download, Code2, RefreshCcw, ArrowLeft } from 'lucide-react';
import html2canvas from 'html2canvas';

interface PaletteViewProps {
  prompt: string;
  data: PaletteData;
  onRegenerate: () => void;
  onBack: () => void;
  isGenerating: boolean;
  onSave: () => void;
  isSaved: boolean;
}

export default function PaletteView({ prompt, data, onRegenerate, onBack, isGenerating, onSave, isSaved }: PaletteViewProps) {
  
  const handleExportPNG = async () => {
    try {
      const element = document.getElementById('export-wrapper');
      if (!element) return;
      
      const originalHeight = element.style.height;
      element.style.height = `${element.offsetHeight}px`; 
      
      const canvas = await html2canvas(element, { 
        scale: 2,
        backgroundColor: '#f4fbf9',
        useCORS: true,
        logging: false
      });
      
      element.style.height = originalHeight;
      
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      const safeName = (data.palette_name || data.project_name || 'paletta').replace(/[^a-zA-Z0-9-]/g, '-').toLowerCase();
      a.download = `${safeName}-palette.png`;
      a.click();
    } catch (e) {
      console.error('Failed to export PNG:', e);
      alert('Failed to export PNG. Please try again.');
    }
  };

  const handleExportCSS = () => {
    let css = `:root {\n`;
    data.colors.forEach(c => {
      const varName = `--color-${c.role.toLowerCase().replace(/\s+/g, '-')}`;
      css += `  ${varName}: ${c.hex.toLowerCase()}; /* ${c.name} */\n`;
    });
    css += `}\n`;
    const blob = new Blob([css], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'palette-vars.css';
    a.click();
    URL.revokeObjectURL(url);
  };
  
  const handleCopyAllHex = () => {
    const hexes = data.colors.map(c => c.hex.toLowerCase()).join(', ');
    navigator.clipboard.writeText(hexes);
    alert('All hex codes copied!');
  };

  return (
    <div className="min-h-screen bg-[#f4fbf9] flex flex-col font-['Inter'] animate-in fade-in duration-500">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-center border-b border-[#dde4e2] bg-white/80 backdrop-blur sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4 w-full max-w-4xl">
           <button onClick={onBack} className="p-2 hover:bg-[#eef5f3] rounded-full transition-colors text-[#3c4a44]">
              <ArrowLeft className="w-5 h-5" />
           </button>
           <div className="flex-1 bg-[#f4fbf9] border border-[#dde4e2] rounded-full px-5 py-2.5 text-sm text-[#161d1c] font-medium truncate shadow-inner">
             {prompt}
           </div>
           <button 
             onClick={onRegenerate} 
             disabled={isGenerating}
             className="flex items-center gap-2 px-5 py-2.5 bg-[#006b54] hover:bg-[#005e49] text-white rounded-full text-sm font-medium transition-all shadow-md shadow-[#00bf98]/20 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
           >
              {isGenerating ? (
                 <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              ) : (
                 <RefreshCcw className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">Regenerate</span>
           </button>
        </div>
      </header>

      {/* EXPORT WRAPPER */}
      <div id="export-wrapper" className="flex-1 w-full flex flex-col bg-[#f4fbf9] pt-8">
        {/* Palette Info */}
        <div className="px-6 py-10 md:py-14 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold font-['Manrope'] tracking-tight text-[#161d1c] mb-4">
          {data.palette_name}
        </h2>
        <p className="text-lg text-[#3c4a44] font-medium leading-relaxed max-w-2xl mx-auto">
          {data.rationale}
        </p>
      </div>

      {/* Palette Container */}
      <main id="palette-container" className="flex-1 w-full flex flex-col items-center max-w-screen-2xl mx-auto">
        <div className="w-full flex-1 flex flex-col shadow-2xl overflow-hidden md:rounded-3xl border border-[#dde4e2]/50 mb-0 md:mb-10">
          {data.colors.map((color, idx) => (
            <Swatch key={idx} color={color} />
          ))}
        </div>
      </main>
      </div>

      {/* Footer Actions */}
      <footer className="px-6 py-8 flex flex-wrap items-center justify-center gap-4 bg-[#f4fbf9]">
        <button 
          onClick={onSave} 
          disabled={isSaved}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all shadow-sm ${
            isSaved
              ? 'bg-[#eef5f3] text-[#3c4a44] border border-[#dde4e2] opacity-70 cursor-not-allowed'
              : 'bg-gradient-to-r from-[#006b54] to-[#00bf98] text-white hover:shadow-[#00bf98]/20 border border-transparent hover:shadow-lg'
          }`}
        >
          {isSaved ? 'Saved \u2713' : 'Save Palette'}
        </button>
        <button onClick={handleCopyAllHex} className="flex items-center gap-2 px-6 py-3 bg-white border border-[#dde4e2] hover:border-[#00bf98] hover:text-[#006b54] text-[#161d1c] rounded-xl font-medium transition-all shadow-sm">
          Copy All Hex
        </button>
        <button onClick={handleExportCSS} className="flex items-center gap-2 px-6 py-3 bg-white border border-[#dde4e2] hover:border-[#00bf98] hover:text-[#006b54] text-[#161d1c] rounded-xl font-medium transition-all shadow-sm">
          <Code2 className="w-5 h-5" />
          CSS Variables
        </button>
        <button onClick={handleExportPNG} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#006b54] to-[#00bf98] text-white hover:shadow-lg hover:shadow-[#00bf98]/20 rounded-xl font-medium transition-all shadow-md">
          <Download className="w-5 h-5 text-white/90" />
          Export PNG
        </button>
      </footer>
    </div>
  );
}
