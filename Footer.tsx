
import React from 'react';
import { ShoppingBag } from 'lucide-react';

export const Footer: React.FC = () => (
  <footer className="py-12 bg-black/40 border-t border-white/5">
    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="bg-mustard p-1.5 rounded-lg">
          <ShoppingBag className="text-graphite" size={20} />
        </div>
        <span className="font-title font-black text-xl tracking-tighter text-white uppercase">BURGER<span className="text-mustard">MASTER</span></span>
      </div>
      
      <p className="text-white/30 text-sm">
        © 2024 Burger Master. Todos os direitos reservados. 🍔
      </p>

      <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-white/40">
        <a href="#" className="hover:text-white transition-colors">Termos</a>
        <a href="#" className="hover:text-white transition-colors">Privacidade</a>
      </div>
    </div>
  </footer>
);
