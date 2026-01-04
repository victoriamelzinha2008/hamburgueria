
import React from 'react';
import { MapPin, Clock, Instagram, MessageCircle, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => (
  <section id="contato" className="py-24 bg-graphite border-t border-white/5">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="bg-mustard/10 p-4 rounded-2xl text-mustard">
            <MapPin size={32} />
          </div>
          <h3 className="text-2xl font-title font-black uppercase">Onde estamos</h3>
          <p className="text-white/60">
            Av. Principal dos Burgers, 1234<br />
            Bairro Gourmet - São Paulo/SP
          </p>
          <a href="#" className="text-mustard font-bold hover:underline flex items-center gap-2">Ver no Maps <ArrowRight size={14} /></a>
        </div>

        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="bg-mustard/10 p-4 rounded-2xl text-mustard">
            <Clock size={32} />
          </div>
          <h3 className="text-2xl font-title font-black uppercase">Horário</h3>
          <p className="text-white/60">
            Terça a Quinta: 18h às 23h<br />
            Sexta a Domingo: 18h às 01h
          </p>
          <span className="inline-flex items-center gap-2 text-green-500 font-bold bg-green-500/10 px-3 py-1 rounded-full text-xs">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> ABERTO AGORA
          </span>
        </div>

        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="bg-mustard/10 p-4 rounded-2xl text-mustard">
            <Instagram size={32} />
          </div>
          <h3 className="text-2xl font-title font-black uppercase">Redes Sociais</h3>
          <p className="text-white/60 mb-2">Siga a gente para novidades e promoções exclusivas!</p>
          <div className="flex gap-4">
            <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-mustard hover:text-graphite transition-all"><Instagram size={20} /></a>
            <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-mustard hover:text-graphite transition-all"><MessageCircle size={20} /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
);
