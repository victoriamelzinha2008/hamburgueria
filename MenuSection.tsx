
import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { MenuItem } from './types';
import { MENU_DATA } from './data';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<'Burgers' | 'Acompanhamentos' | 'Bebidas'>('Burgers');
  
  const filteredItems = useMemo(() => {
    return MENU_DATA.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="py-12 md:py-24 bg-graphite">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-mustard font-title font-black text-4xl md:text-6xl mb-4 uppercase">Cardápio</h2>
          <div className="h-1.5 w-24 bg-darkRed mx-auto mb-8 rounded-full"></div>
          <p className="text-white/50 max-w-lg mx-auto mb-10">
            Explore nossas criações artesanais preparadas com os melhores ingredientes da região.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {['Burgers', 'Acompanhamentos', 'Bebidas'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-8 py-3 rounded-full font-bold transition-all border-2 ${
                  activeCategory === cat 
                    ? 'bg-mustard border-mustard text-graphite shadow-[0_5px_15px_rgba(255,195,0,0.3)]' 
                    : 'bg-transparent border-white/10 text-white/50 hover:border-white/30'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white/[0.03] border border-white/5 rounded-3xl overflow-hidden hover:border-mustard/30 transition-all group flex flex-col h-full shadow-lg"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-darkRed text-white px-3 py-1 rounded-lg font-black text-lg">
                  R$ {item.price.toFixed(2)}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-title font-black mb-2">{item.name}</h3>
                <p className="text-white/60 mb-6 flex-grow">{item.description}</p>
                <button 
                  onClick={() => onAddToCart(item)}
                  className="w-full bg-mustard text-graphite py-4 rounded-xl font-black text-sm uppercase flex items-center justify-center gap-2 hover:bg-white transition-all transform active:scale-95"
                >
                  <Plus size={18} /> Adicionar ao pedido
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
