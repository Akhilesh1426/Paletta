import { useState } from 'react';
import type { ColorItem } from '../types';
import { Copy, Check } from 'lucide-react';

interface SwatchProps {
  color: ColorItem;
}

function getContrastColor(hexColor: string) {
  if (!hexColor || hexColor.length < 6) return 'text-[#161d1c]';
  
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return yiq >= 128 ? 'text-[#161d1c]' : 'text-white';
}

export default function Swatch({ color }: SwatchProps) {
  const [copied, setCopied] = useState(false);
  const textColorClass = getContrastColor(color.hex);

  const handleCopy = () => {
    navigator.clipboard.writeText(color.hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className={`group relative w-full h-32 md:h-40 flex items-center justify-between px-6 md:px-12 transition-all duration-300 hover:h-48 cursor-pointer ${textColorClass}`}
      style={{ backgroundColor: color.hex }}
      onClick={handleCopy}
    >
      <div className="flex flex-col justify-center h-full">
        <h3 className="text-2xl md:text-3xl font-bold font-['Manrope'] tracking-tight flex items-center gap-3 transition-transform group-hover:translate-x-2">
          {color.hex.toUpperCase()}
          {copied ? (
            <Check className="w-5 h-5 opacity-80" />
          ) : (
            <Copy className="w-5 h-5 opacity-0 group-hover:opacity-60 transition-opacity" />
          )}
        </h3>
        <p className="text-lg md:text-xl font-medium opacity-90 mt-1 transition-transform group-hover:translate-x-2">{color.name}</p>
        <span className="inline-block mt-3 text-xs md:text-sm uppercase tracking-widest font-bold opacity-75 border border-current rounded-full px-3 py-1 self-start transition-transform group-hover:translate-x-2">
          {color.role}
        </span>
      </div>

      <div className="hidden md:flex flex-col justify-center items-end h-full py-8 max-w-sm text-right opacity-0 group-hover:opacity-100 transition-opacity duration-300 group-hover:-translate-x-2">
        <p className="text-sm font-medium leading-relaxed opacity-90">
          {color.psychology}
        </p>
      </div>

      <div className="absolute bottom-4 right-6 md:hidden max-w-[50%] text-right opacity-0 group-hover:opacity-100 transition-opacity">
         <p className="text-xs opacity-90 leading-tight">{color.psychology}</p>
      </div>
    </div>
  );
}
