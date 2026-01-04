
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'Burgers' | 'Acompanhamentos' | 'Bebidas';
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface CheckoutData {
  nome: string;
  endereco: string;
  telefone: string;
  pagamento: 'PIX' | 'Cartão (na entrega)' | 'Dinheiro';
  observacoes: string;
}
