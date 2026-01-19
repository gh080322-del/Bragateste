
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

interface HeroProps {
  onOrderNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderNow }) => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      <div 
        className="absolute inset-0 z-0 scale-105"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2000")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.35)'
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-8 animate-pulse">
          <Logo className="w-4 h-4" />
          <span className="text-orange-500 text-[10px] font-black uppercase tracking-[0.2em]">
            Aberto agora - Peça Já!
          </span>
        </div>
        
        <h1 className="text-4xl md:text-8xl font-black text-white mb-6 leading-none tracking-tighter uppercase italic">
          O sabor que você <br />
          <span className="text-orange-500 not-italic">merece</span>.
        </h1>
        
        <p className="text-base md:text-lg text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed font-medium">
          Ingredientes frescos, preparo artesanal e entrega relâmpago. 
          Experimente o delivery mais premium da cidade.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button 
            onClick={onOrderNow}
            className="group px-10 py-5 bg-orange-600 hover:bg-orange-700 text-white font-black rounded-2xl transition-all flex items-center space-x-3 text-sm uppercase tracking-widest italic shadow-xl shadow-orange-600/20 active:scale-95"
          >
            <span>Explorar Cardápio</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-10 py-5 bg-zinc-900/50 hover:bg-zinc-800 text-white font-black rounded-2xl transition-all border border-zinc-800 text-sm uppercase tracking-widest italic backdrop-blur-md active:scale-95">
            Localização
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-3 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-500/50 italic">Scroll</span>
        <div className="w-7 h-12 border-2 border-orange-500/30 rounded-full flex justify-center p-1.5 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
          <div className="w-1 h-2.5 bg-orange-500 rounded-full animate-mouse-wheel" />
        </div>
      </div>
    </div>
  );
};
