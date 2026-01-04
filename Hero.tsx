
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_NUMBER } from './data';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const handleMenuClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('cardapio');
    window.scrollTo(0, 0);
  };

  return (
    <section id="início" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1586816001966-79b736744398?q=80&w=1920&auto=format&fit=crop" 
          alt="Banner Burger" 
          className="w-full h-full object-cover brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/40"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-darkRed text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 animate-bounce">
            🔥 O melhor da cidade
          </div>
          <h1 className="text-5xl md:text-8xl font-title font-black leading-tight mb-6">
            HAMBÚRGUER <br />
            <span className="text-mustard italic">RAIZ</span> DE VERDADE.
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-xl leading-relaxed">
            Blend secreto, ingredientes frescos e aquele toque defumado que você só encontra aqui. Peça o seu agora e sinta a diferença.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleMenuClick}
              className="bg-mustard text-graphite px-10 py-5 rounded-full font-black text-lg hover:bg-white transition-all flex items-center justify-center gap-3 group"
            >
              VER CARDÁPIO <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-full font-black text-lg hover:bg-white hover:text-graphite transition-all flex items-center justify-center gap-3"
            >
              PEDIR AGORA
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
