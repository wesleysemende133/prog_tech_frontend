import type { IconName } from '../components/Icons';

// TEXTOS DE EXEMPLO: substitua pelos dados reais da empresa antes de publicar.
export const CONTACT = {
  whatsapp: '258840000000',
  phoneLabel: '+258 84 000 0000',
  email: 'loja@exemplo.co.mz',
  address: 'Maputo, Moçambique',
};

export const BENEFITS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'truck', title: 'Entrega ao domicílio', text: 'Receba as compras onde estiver e acompanhe o pedido na sua conta.' },
  { icon: 'card', title: 'Pagamento simples', text: 'Preços em meticais e total confirmado antes de pagar.' },
  { icon: 'shield', title: 'Produtos de confiança', text: 'Equipamentos selecionados pela equipa da Prog Tech Solution.' },
  { icon: 'headset', title: 'Apoio em português', text: 'Tire dúvidas por WhatsApp antes e depois da compra.' },
];

export const FAQ: { q: string; a: string }[] = [
  { q: 'Como faço uma encomenda?', a: 'Escolha os produtos, adicione-os ao carrinho e finalize com a sua conta. O pedido fica registado em “Pedidos”.' },
  { q: 'Como posso pagar?', a: 'Estamos a ativar o pagamento por M-Pesa e e-Mola. Depois da encomenda, a nossa equipa contacta-o para confirmar o pagamento.' },
  { q: 'Posso vender os meus produtos na loja?', a: 'Sim. Crie uma conta de vendedor e publique os seus produtos, com preço e stock.' },
  { q: 'Onde vejo o estado do meu pedido?', a: 'Na área “Pedidos” da sua conta, com o estado e o total de cada compra.' },
];

// Mostrados apenas quando a loja ainda não tem produtos publicados.
export const DEMO_PRODUCTS: { name: string; category: string }[] = [
  { name: 'Smartphone Aurora 128 GB', category: 'telefones' },
  { name: 'Carregador rápido 20 W', category: 'acessorios' },
  { name: 'Auriculares sem fios Pulse', category: 'audio' },
  { name: 'Portátil Nimbus 14"', category: 'computadores' },
];
