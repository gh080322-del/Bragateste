
import React from 'react';
import { Logo } from './Logo';

export const BragaBranding: React.FC = () => {
  return (
    <div className="bg-black py-32 border-t border-zinc-900 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-zinc-900 uppercase tracking-tighter select-none whitespace-nowrap">
          BRAGA • BRAGA • BRAGA
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <div className="mb-16 inline-block">
          <div className="relative w-40 h-40 mx-auto flex items-center justify-center group">
            <div className="absolute inset-0 bg-orange-600/20 blur-3xl group-hover:bg-orange-600/40 transition-colors animate-pulse"></div>
            <Logo className="relative z-10 w-full h-full transform hover:scale-110 transition-transform duration-700" />
          </div>
        </div>

        <h2 className="text-6xl md:text-9xl font-black text-white uppercase italic tracking-tighter mb-8">
          BR<span className="text-orange-500 not-italic">AGA</span>
        </h2>
        <p className="text-zinc-500 max-w-2xl mx-auto text-sm md:text-lg font-medium leading-relaxed uppercase tracking-[0.3em]">
          Qualidade que você sente. <br/>
          <span className="text-orange-500/50">Experiência que você compartilha.</span>
        </p>
      </div>
    </div>
  );
};
