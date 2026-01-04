
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu as MenuIcon, X, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from './data';

interface HeaderProps {
  onCartClick: () => void;
  cartCount: number;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onCartClick, cartCount, currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, page: string) => {
    e.preventDefault();
    onNavigate(page);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const menuItems = [
    { label: 'Início', value: 'inicio' },
    { label: 'Cardápio', value: 'cardapio' },
    { label: 'Sobre', value: 'sobre' },
    { label: 'Contato', value: 'contato' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || currentPage !== 'inicio' ? 'bg-graphite/95 backdrop-blur-sm py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <button onClick={(e) => handleLinkClick(e, 'inicio')} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="bg-mustard p-1.5 rounded-lg">
            <ShoppingBag className="text-graphite" size={24} />
          </div>
          <span className="font-title font-black text-2xl tracking-tighter text-white">BURGER<span className="text-mustard">MASTER</span></span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a 
              key={item.value} 
              href={`#${item.value}`}
              onClick={(e) => handleLinkClick(e, item.value)}
              className={`font-medium text-sm uppercase tracking-widest transition-colors ${
                currentPage === item.value ? 'text-mustard' : 'text-white hover:text-mustard'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={onCartClick}
            className="relative p-2 bg-graphite border border-white/10 rounded-full hover:bg-white/5 transition-all group"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-mustard text-graphite text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-graphite group-hover:scale-110 transition-transform">
                {cartCount}
              </span>
            )}
          </button>
          
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            className="hidden md:flex items-center gap-2 bg-mustard text-graphite px-6 py-2.5 rounded-full font-bold text-sm hover:bg-white transition-all transform active:scale-95"
          >
            PEDIR AGORA
          </a>

          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-graphite border-t border-white/10 px-4 py-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {menuItems.map((item) => (
            <button 
              key={item.value} 
              onClick={(e) => handleLinkClick(e, item.value)}
              className={`text-2xl font-title font-bold text-left ${
                currentPage === item.value ? 'text-mustard' : 'text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            className="bg-mustard text-graphite w-full py-4 rounded-xl font-bold text-center flex items-center justify-center gap-2"
          >
            <MessageCircle size={20} /> PEDIR NO WHATSAPP
          </a>
        </div>
      )}
    </header>
  );
};
