
import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink, Instagram, Facebook, Twitter, Smartphone } from 'lucide-react';
import { Logo } from './Logo';

export const Contact: React.FC = () => {
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Av.+Gastronomia,+1234+-+Jardins,+São+Paulo+-+SP";

  const handleMapsClick = () => {
    window.open(googleMapsUrl, '_blank');
  };

  return (
    <div className="py-24 bg-black pt-40 min-h-screen selection:bg-orange-500">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Ultra Minimalista */}
        <div className="mb-16 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
            <div className="w-8 h-[1px] bg-orange-500/50"></div>
            <span className="text-orange-500 text-[9px] font-black uppercase tracking-[0.6em]">Conexão Direta</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tighter leading-none">
            BRAGA<span className="text-orange-500 not-italic">.</span> <span className="text-zinc-800">SUPPORT</span>
          </h2>
        </div>

        {/* Grade de Squares Compactos e Estilizados */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          
          {/* Square: Localização */}
          <button 
            onClick={handleMapsClick}
            className="group relative aspect-square bg-zinc-900/10 backdrop-blur-xl border border-white/5 p-6 md:p-8 rounded-[24px] flex flex-col justify-between items-start text-left transition-all duration-500 hover:border-orange-500/40 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(249,115,22,0.05)]"
          >
            <div className="w-10 h-10 bg-zinc-800/30 rounded-xl flex items-center justify-center group-hover:bg-orange-600 transition-all duration-500 border border-white/5">
              <MapPin className="text-orange-500 w-4 h-4 group-hover:text-white transition-colors" />
            </div>
            <div className="w-full">
              <h3 className="text-sm md:text-lg font-black text-white uppercase italic tracking-tighter mb-1 flex items-center">
                Jardins, SP
                <ExternalLink size={12} className="ml-2 opacity-0 group-hover:opacity-100 transition-all text-orange-500" />
              </h3>
              <p className="text-zinc-600 text-[8px] md:text-[9px] font-bold leading-tight uppercase tracking-widest group-hover:text-zinc-400 transition-colors">
                Av. Gastronomia, 1234
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[24px]" />
          </button>

          {/* Square: WhatsApp */}
          <a 
            href="https://wa.me/551140041234"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square bg-zinc-900/10 backdrop-blur-xl border border-white/5 p-6 md:p-8 rounded-[24px] flex flex-col justify-between items-start transition-all duration-500 hover:border-green-500/40 hover:-translate-y-1"
          >
            <div className="w-10 h-10 bg-zinc-800/30 rounded-xl flex items-center justify-center group-hover:bg-green-600 transition-all duration-500 border border-white/5">
              <MessageCircle className="text-green-500 w-4 h-4 group-hover:text-white transition-colors" />
            </div>
            <div className="w-full">
              <h3 className="text-sm md:text-lg font-black text-white uppercase italic tracking-tighter mb-1">WhatsApp</h3>
              <p className="text-zinc-600 text-[8px] md:text-[9px] font-bold uppercase tracking-widest group-hover:text-green-500 transition-colors">
                Online Agora
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[24px]" />
          </a>

          {/* Square: Horários */}
          <div className="group relative aspect-square bg-zinc-900/10 backdrop-blur-xl border border-white/5 p-6 md:p-8 rounded-[24px] flex flex-col justify-between items-start transition-all duration-500 hover:border-zinc-700 hover:-translate-y-1">
            <div className="w-10 h-10 bg-zinc-800/30 rounded-xl flex items-center justify-center border border-white/5">
              <Clock className="text-zinc-500 w-4 h-4 group-hover:text-orange-500 transition-colors" />
            </div>
            <div className="w-full">
              <h3 className="text-sm md:text-lg font-black text-white uppercase italic tracking-tighter mb-2">Horários</h3>
              <div className="space-y-1">
                <div className="flex justify-between text-[7px] md:text-[8px] font-black text-zinc-600 tracking-tighter uppercase">
                  <span>SEG-QUI</span>
                  <span className="text-zinc-400">18-23H</span>
                </div>
                <div className="flex justify-between text-[7px] md:text-[8px] font-black text-zinc-600 tracking-tighter uppercase">
                  <span>SEX-DOM</span>
                  <span className="text-zinc-400">12-00H</span>
                </div>
              </div>
            </div>
          </div>

          {/* Square: Instagram */}
          <a 
            href="#"
            className="group relative aspect-square bg-orange-600 p-6 md:p-8 rounded-[24px] flex flex-col justify-between items-start transition-all duration-500 hover:bg-orange-700 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(249,115,22,0.2)]"
          >
            <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
              <Instagram className="text-white w-4 h-4" />
            </div>
            <div className="w-full">
              <h3 className="text-sm md:text-lg font-black text-white uppercase italic tracking-tighter mb-1">Instagram</h3>
              <p className="text-white/60 text-[8px] md:text-[9px] font-bold uppercase tracking-widest">
                @braga_delivery
              </p>
            </div>
          </a>

        </div>

        {/* Footer Minimalista da Seção */}
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center gap-4 opacity-20 hover:opacity-100 transition-opacity">
          <div className="flex items-center space-x-2">
            <Logo className="w-4 h-4 grayscale" />
            <span className="text-zinc-500 text-[8px] font-black uppercase tracking-[0.4em]">Experiência Premium</span>
          </div>
          <div className="h-[1px] flex-1 bg-zinc-900 mx-8 hidden md:block"></div>
          <p className="text-zinc-600 text-[8px] font-black uppercase tracking-[0.2em]">
            BRAGA DELIVERIES © 2024
          </p>
        </div>

      </div>
    </div>
  );
};
