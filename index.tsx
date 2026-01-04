
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { MessageCircle } from 'lucide-react';

// Tipos e Dados
import { MenuItem, CartItem } from './types';
import { WHATSAPP_NUMBER } from './data';

// Componentes
import { Header } from './Header';
import { Hero } from './Hero';
import { MenuSection } from './MenuSection';
import { CartSidebar } from './CartSidebar';
import { About } from './About';
import { Contact } from './Contact';
import { Footer } from './Footer';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('inicio');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => {
      return prev.map(i => {
        if (i.id === id) {
          const newQty = Math.max(0, i.quantity + delta);
          return { ...i, quantity: newQty };
        }
        return i;
      }).filter(i => i.quantity > 0);
    });
  };

  // Previne scroll do body quando o carrinho está aberto
  useEffect(() => {
    if (isCartOpen) {
      document.body.classList.add('cart-open');
    } else {
      document.body.classList.remove('cart-open');
    }
  }, [isCartOpen]);

  // Função para renderizar a página correta
  const renderPage = () => {
    switch (currentPage) {
      case 'inicio':
        return <Hero onNavigate={setCurrentPage} />;
      case 'cardapio':
        return (
          <div className="pt-20 min-h-screen">
            <MenuSection onAddToCart={addToCart} />
          </div>
        );
      case 'sobre':
        return (
          <div className="pt-20 min-h-screen">
            <About />
          </div>
        );
      case 'contato':
        return (
          <div className="pt-20 min-h-screen">
            <Contact />
          </div>
        );
      default:
        return <Hero onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onCartClick={() => setIsCartOpen(true)} 
        cartCount={cartCount} 
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />
      
      <main className="flex-grow animate-in fade-in duration-500">
        {renderPage()}
      </main>

      <Footer />

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart} 
        onUpdateQty={updateQuantity}
      />

      {/* Botão Flutuante WhatsApp */}
      <a 
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all md:p-5"
        title="Peça no WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<App />);
}
