import { useState, useEffect } from 'react';
import { Sparkles, Library } from 'lucide-react';
import type { PaletteData, SavedPalette } from './types';
import PaletteView from './components/PaletteView';
import LibraryDrawer from './components/LibraryDrawer';
import { generatePalette } from './lib/groq';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [paletteData, setPaletteData] = useState<PaletteData | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Library
  const [savedPalettes, setSavedPalettes] = useState<SavedPalette[]>([]);
  const [showLibrary, setShowLibrary] = useState(false);

  useEffect(() => {
    // Load session persistence
    const savedPalette = localStorage.getItem('current_palette');
    const savedPrompt = localStorage.getItem('current_prompt');
    if (savedPalette) {
      try {
        setPaletteData(JSON.parse(savedPalette));
      } catch (e) { }
    }
    if (savedPrompt) {
      setPrompt(savedPrompt);
    }

    // Load Library
    const library = localStorage.getItem('chromata_palettes');
    if (library) {
      try {
        setSavedPalettes(JSON.parse(library));
      } catch (e) { }
    }
  }, []);

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!prompt.trim()) return;

    setErrorMsg('');

    // Check for API key in env
    const apiKey = import.meta.env.VITE_GROQ_API_KEY;
    if (!apiKey) {
      setErrorMsg('VITE_GROQ_API_KEY environment variable is missing. Please add it to .env.local.');
      return;
    }

    setIsGenerating(true);

    try {
      const data = await generatePalette(prompt, apiKey);
      setPaletteData(data);
      localStorage.setItem('current_palette', JSON.stringify(data));
      localStorage.setItem('current_prompt', prompt);
    } catch (err) {
      console.error(err);
      const message = err instanceof Error ? err.message : 'Failed to generate palette. Please check your API key and try again.';
      setErrorMsg(message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBack = () => {
    setPaletteData(null);
    localStorage.removeItem('current_palette');
  };

  const handleSavePalette = () => {
    if (!paletteData) return;
    if (savedPalettes.length >= 20) {
      alert("You've reached the maximum limit of 20 saved palettes. Please delete some before saving new ones.");
      return;
    }
    const newSaved: SavedPalette = {
      ...paletteData,
      id: crypto.randomUUID(),
      saved_at: new Date().toISOString(),
      user_prompt: prompt,
      project_name: paletteData.project_name || prompt.substring(0, 40).trim() + '...'
    };
    const newArr = [newSaved, ...savedPalettes];
    setSavedPalettes(newArr);
    localStorage.setItem('chromata_palettes', JSON.stringify(newArr));
  };

  const handleDeletePalette = (id: string) => {
    const newArr = savedPalettes.filter(p => p.id !== id);
    setSavedPalettes(newArr);
    localStorage.setItem('chromata_palettes', JSON.stringify(newArr));
  };

  const handleRenamePalette = (id: string, newName: string) => {
    const newArr = savedPalettes.map(p =>
      p.id === id ? { ...p, project_name: newName } : p
    );
    setSavedPalettes(newArr);
    localStorage.setItem('chromata_palettes', JSON.stringify(newArr));
  };

  const handleSelectPalette = (savedPalette: SavedPalette) => {
    setPrompt(savedPalette.user_prompt);
    setPaletteData(savedPalette);
    setShowLibrary(false);
  };

  const isCurrentSaved = !!paletteData && savedPalettes.some(
    p => p.palette_name === paletteData.palette_name && p.rationale === paletteData.rationale
  );

  if (paletteData) {
    return (
      <PaletteView
        prompt={prompt}
        data={paletteData}
        onRegenerate={handleGenerate}
        onBack={handleBack}
        isGenerating={isGenerating}
        onSave={handleSavePalette}
        isSaved={isCurrentSaved}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f4fbf9] text-[#223634] flex flex-col font-['Inter'] selection:bg-[#68fbd0] selection:text-[#005d49] animate-in fade-in duration-500 overflow-x-hidden relative">

      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#f4fbf9]/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(34,54,52,0.05)]">
        <div className="flex justify-between items-center px-6 md:px-12 py-6 w-full max-w-[1440px] mx-auto">
          <div className="text-2xl font-black text-[#223634] tracking-tighter cursor-pointer flex items-center gap-2">
            Paletta
          </div>
          <div className="hidden md:flex items-center gap-12">
            <span className="font-['Manrope'] font-bold tracking-tight text-sm uppercase text-[#00BF98] border-b-2 border-[#00BF98] pb-1 cursor-pointer">Explore</span>
            <button onClick={() => setShowLibrary(true)} className="font-['Manrope'] font-bold tracking-tight text-sm uppercase text-[#223634]/60 hover:text-[#00BF98] transition-colors">Library</button>
          </div>
          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-4">
            <button onClick={() => setShowLibrary(true)} className="text-[#223634]/60 hover:text-[#00BF98]"><Library className="w-5 h-5" /></button>
          </div>
        </div>
      </nav>

      {/* Main Content Canvas */}
      <main className="relative flex-1 flex flex-col items-center justify-center px-6 w-full pt-24">
        {/* Ambient Background Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-[#68fbd0]/20 rounded-full blur-[100px] md:blur-[120px] pointer-events-none -z-10"></div>

        {/* Center Stage */}
        <div className="w-full max-w-4xl text-center flex flex-col items-center z-10 -mt-10">
          <div className="mb-10 md:mb-16">
            <h1 className="font-['Manrope'] text-[72px] md:text-[140px] lg:text-[180px] font-extrabold tracking-tighter leading-none text-[#223634]">
              Paletta
            </h1>
            <p className="font-['Inter'] text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-[#223634]/40 mt-4 md:mt-6">
              The Architect of Colour
            </p>
          </div>

          <form onSubmit={handleGenerate} className="w-full max-w-2xl group relative">
            <div className="w-full bg-[#223634] text-[#f4fbf9] rounded-2xl p-2 flex flex-col md:flex-row items-center shadow-2xl shadow-[#223634]/10 border border-[#223634]/5 focus-within:ring-2 focus-within:ring-[#006b54]/50 transition-all">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                autoFocus
                disabled={isGenerating}
                className="flex-grow w-full bg-transparent border-none focus:outline-none focus:ring-0 text-base md:text-lg py-4 md:py-6 px-6 font-['Inter'] placeholder:text-[#f4fbf9]/30 placeholder:italic"
                placeholder="Describe your project... Give it a mood, an industry, a feeling..."
              />
              <button
                type="submit"
                disabled={!prompt.trim() || isGenerating}
                className="w-full md:w-auto bg-[#006b54] hover:bg-[#005e49] text-[#dffff1] h-full px-8 py-4 md:py-0 md:h-[60px] rounded-xl flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
              >
                <span className="font-['Manrope'] font-bold text-sm uppercase tracking-wider">
                  {isGenerating ? 'Generating...' : 'Generate'}
                </span>
                {isGenerating ? (
                  <div className="w-5 h-5 border-2 border-[#dffff1]/30 border-t-[#dffff1] rounded-full animate-spin"></div>
                ) : (
                  <Sparkles className="w-5 h-5" />
                )}
              </button>
            </div>

            {errorMsg && (
              <div className="mt-6 text-[#9f403d] bg-[#fe8983]/10 px-4 py-3 rounded-xl text-sm font-medium w-full text-center border border-[#9f403d]/20">
                {errorMsg}
              </div>
            )}

            {/* Suggestions / Voids */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-6 opacity-60 group-focus-within:opacity-100 transition-opacity duration-500">
              <button type="button" onClick={() => setPrompt("Minimalist Nordic Interior")} className="text-[10px] uppercase tracking-widest text-[#223634]/40 hover:text-[#006b54] font-bold transition-colors">Try: Minimalist Nordic Interior</button>
              <button type="button" onClick={() => setPrompt("90s Cyberpunk Aesthetic")} className="hidden sm:block text-[10px] uppercase tracking-widest text-[#223634]/40 hover:text-[#006b54] font-bold transition-colors">Try: 90s Cyberpunk Aesthetic</button>
              <button type="button" onClick={() => setPrompt("Organic Matcha Branding")} className="text-[10px] uppercase tracking-widest text-[#223634]/40 hover:text-[#006b54] font-bold transition-colors">Try: Organic Matcha Branding</button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 md:py-12 bg-transparent z-10 relative mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 w-full max-w-[1440px] mx-auto opacity-40 hover:opacity-100 transition-opacity">
          <div className="font-['Inter'] text-[10px] tracking-widest uppercase text-[#223634] font-bold">
            © 2026 Paletta Lab. All rights reserved.
          </div>
          <div className="flex gap-6 md:gap-12 mt-6 md:mt-0">
            <a className="font-['Inter'] text-[10px] tracking-widest font-bold uppercase text-[#223634] hover:text-[#00BF98] transition-colors" href="#">Privacy</a>
            <a className="font-['Inter'] text-[10px] tracking-widest font-bold uppercase text-[#223634] hover:text-[#00BF98] transition-colors" href="#">Terms</a>
            <a className="font-['Inter'] text-[10px] tracking-widest font-bold uppercase text-[#223634] hover:text-[#00BF98] transition-colors" href="#">Twitter</a>
            <a className="font-['Inter'] text-[10px] tracking-widest font-bold uppercase text-[#223634] hover:text-[#00BF98] transition-colors" href="#">Discord</a>
          </div>
        </div>
      </footer>

      <LibraryDrawer
        isOpen={showLibrary}
        onClose={() => setShowLibrary(false)}
        palettes={savedPalettes}
        onDelete={handleDeletePalette}
        onSelect={handleSelectPalette}
        onRename={handleRenamePalette}
      />
    </div>
  );
}
