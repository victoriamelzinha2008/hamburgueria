
import React, { useState } from 'react';
import { X, ShoppingBag, Minus, Plus, ChevronRight, ChevronLeft, CreditCard, Banknote, QrCode } from 'lucide-react';
import { CartItem, CheckoutData } from './types';
import { WHATSAPP_NUMBER } from './data';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: number, delta: number) => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQty 
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState<CheckoutData>({
    nome: '',
    endereco: '',
    telefone: '',
    pagamento: 'PIX',
    observacoes: ''
  });

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    
    const itemsList = items
      .map(item => `✅ *${item.quantity}x ${item.name}* - R$ ${(item.price * item.quantity).toFixed(2)}`)
      .join('%0A');
    
    // Organização estética da mensagem para o WhatsApp
    const message = 
      `🍔 *NOVO PEDIDO - BURGER MASTER* 🍔%0A` +
      `━━━━━━━━━━━━━━━━━━━━━%0A` +
      `👤 *DADOS DO CLIENTE*%0A` +
      `*Nome:* ${formData.nome}%0A` +
      `*Contato:* ${formData.telefone}%0A%0A` +
      `📍 *ENDEREÇO DE ENTREGA*%0A` +
      `${formData.endereco}%0A%0A` +
      `🛒 *ITENS DO PEDIDO*%0A` +
      `${itemsList}%0A` +
      `━━━━━━━━━━━━━━━━━━━━━%0A` +
      `💳 *FORMA DE PAGAMENTO*%0A` +
      `*${formData.pagamento}*%0A%0A` +
      (formData.observacoes ? `📝 *OBSERVAÇÕES:*%0A_${formData.observacoes}_%0A%0A` : '') +
      `💰 *VALOR TOTAL: R$ ${total.toFixed(2)}*%0A` +
      `━━━━━━━━━━━━━━━━━━━━━%0A` +
      `✨ _Pedido feito via Site Burger Master_`;
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const isFormValid = formData.nome.length > 2 && formData.endereco.length > 5 && formData.telefone.length > 8;

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-graphite z-[101] shadow-2xl transition-transform duration-500 ease-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-3">
              {isCheckingOut && (
                <button 
                  onClick={() => setIsCheckingOut(false)}
                  className="p-2 hover:bg-white/10 rounded-full text-white/50 hover:text-white"
                >
                  <ChevronLeft size={20} />
                </button>
              )}
              <h2 className="font-title font-black text-xl uppercase tracking-tighter">
                {isCheckingOut ? 'Finalizar Pedido' : 'Seu Pedido'}
              </h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white">
              <X size={24} />
            </button>
          </div>

          <div className="flex-grow overflow-y-auto">
            {!isCheckingOut ? (
              /* Lista de Itens */
              <div className="p-6 space-y-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
                    <ShoppingBag size={64} className="mb-4" />
                    <p className="text-xl font-bold">O carrinho está vazio</p>
                    <p className="text-sm">Que tal escolher um burguer delicioso?</p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center animate-in slide-in-from-right-4 duration-300">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/5" />
                      <div className="flex-grow">
                        <h4 className="font-bold text-sm">{item.name}</h4>
                        <p className="text-mustard font-bold text-xs">R$ {item.price.toFixed(2)}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <button 
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="p-1 border border-white/20 rounded-md hover:bg-white/10"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="font-bold text-sm min-w-[20px] text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="p-1 border border-white/20 rounded-md hover:bg-white/10"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                      <div className="text-right font-bold text-sm">
                        R$ {(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              /* Formulário de Finalização */
              <div className="p-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-400">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Nome Completo *</label>
                    <input 
                      type="text"
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      placeholder="Seu nome"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-mustard/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Endereço de Entrega *</label>
                    <textarea 
                      name="endereco"
                      value={formData.endereco}
                      onChange={handleInputChange}
                      placeholder="Rua, número, complemento"
                      rows={3}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-mustard/50 transition-colors resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Telefone *</label>
                    <input 
                      type="tel"
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleInputChange}
                      placeholder="(61) 99999-9999"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-mustard/50 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Forma de Pagamento *</label>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { id: 'PIX', icon: <QrCode size={18} />, label: 'PIX' },
                      { id: 'Cartão (na entrega)', icon: <CreditCard size={18} />, label: 'Cartão (na entrega)' },
                      { id: 'Dinheiro', icon: <Banknote size={18} />, label: 'Dinheiro' },
                    ].map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setFormData(prev => ({ ...prev, pagamento: p.id as any }))}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                          formData.pagamento === p.id 
                            ? 'bg-mustard/10 border-mustard text-mustard shadow-[0_0_20px_rgba(255,195,0,0.1)]' 
                            : 'bg-white/[0.02] border-white/5 text-white/50 hover:border-white/20'
                        }`}
                      >
                        {p.icon}
                        <span className="font-bold text-sm">{p.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Observações</label>
                  <input 
                    type="text"
                    name="observacoes"
                    value={formData.observacoes}
                    onChange={handleInputChange}
                    placeholder="Alguma observação sobre o pedido?"
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-mustard/50 transition-colors"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer do Carrinho */}
          {items.length > 0 && (
            <div className="p-6 bg-white/[0.02] border-t border-white/10">
              <div className="flex justify-between items-center mb-6">
                <span className="text-white/40 text-sm uppercase font-bold tracking-widest">Total</span>
                <span className="text-white text-2xl font-black">R$ {total.toFixed(2)}</span>
              </div>
              
              {!isCheckingOut ? (
                <button 
                  onClick={() => setIsCheckingOut(true)}
                  className="w-full bg-mustard text-graphite py-5 rounded-2xl font-black text-lg hover:bg-white transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(255,195,0,0.2)]"
                >
                  FINALIZAR PEDIDO <ChevronRight />
                </button>
              ) : (
                <button 
                  onClick={handleCheckout}
                  disabled={!isFormValid}
                  className={`w-full py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(255,195,0,0.2)] ${
                    isFormValid 
                      ? 'bg-mustard text-graphite hover:bg-white' 
                      : 'bg-white/10 text-white/20 cursor-not-allowed shadow-none'
                  }`}
                >
                  PEDIR NO WHATSAPP <ChevronRight />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
