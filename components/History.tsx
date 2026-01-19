
import React from 'react';

interface HistoryProps {
  isCompact?: boolean;
}

export const History: React.FC<HistoryProps> = ({ isCompact = false }) => {
  return (
    <div className={`${isCompact ? 'py-12' : 'py-24 pt-40'} bg-zinc-950`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-orange-600/10 blur-[100px] rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800" 
              alt="Cozinha Chef"
              className="relative z-10 w-full rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 shadow-xl"
            />
            {!isCompact && (
              <div className="absolute -bottom-4 -right-4 bg-orange-600 px-6 py-5 rounded-xl z-20 hidden md:block">
                <span className="text-4xl font-extrabold block">15+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/90">Anos de Gastronomia</span>
              </div>
            )}
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className={`${isCompact ? 'text-3xl md:text-4xl' : 'text-4xl md:text-5xl'} font-extrabold text-white uppercase mb-6 leading-tight`}>
              A chama que <br />
              <span className="text-orange-500">nunca se apaga</span>
            </h2>
            <div className="space-y-4 text-gray-400 text-sm md:text-base leading-relaxed">
              <p>
                Fundado em 2008, o <strong className="text-white font-semibold">BRAGA</strong> nasceu de uma paixão ardente pela gastronomia de rua levada ao próximo nível. O que começou como um pequeno food truck no centro da cidade, rapidamente se tornou referência em sabor e agilidade.
              </p>
              <p>
                Nossa filosofia é simples: ingredientes da mais alta qualidade, técnicas clássicas e uma pitada de ousadia moderna. Cada prato que sai da nossa cozinha conta uma parte da nossa jornada.
              </p>
              {!isCompact && (
                <>
                  <p className="border-l-2 border-orange-500 pl-6 italic text-gray-300 text-lg font-medium">
                    "Não entregamos apenas comida; entregamos um momento de prazer gastronômico no conforto do seu lar."
                  </p>
                  <div className="pt-4">
                    <p className="text-sm font-bold uppercase tracking-wider text-orange-500">Chef & Fundador</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
