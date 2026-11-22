import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';

export interface CartItem {
  productId: number;
  name: string;
  priceCents: number;
  currency: string;
  imageUrl: string;
  category?: string;
  stock: number;
  quantity: number;
}

type Action =
  | { type: 'add'; item: Omit<CartItem, 'quantity'>; qty: number }
  | { type: 'setQty'; productId: number; qty: number }
  | { type: 'remove'; productId: number }
  | { type: 'clear' };

const KEY = 'loja.cart';
const clamp = (n: number, stock: number) => Math.max(1, Math.min(n, stock));

function reducer(state: CartItem[], a: Action): CartItem[] {
  switch (a.type) {
    case 'add': {
      const found = state.find((i) => i.productId === a.item.productId);
      if (found) {
        return state.map((i) =>
          i.productId === a.item.productId
            ? { ...a.item, quantity: clamp(i.quantity + a.qty, a.item.stock) }
            : i,
        );
      }
      return [...state, { ...a.item, quantity: clamp(a.qty, a.item.stock) }];
    }
    case 'setQty':
      return state.map((i) => (i.productId === a.productId ? { ...i, quantity: clamp(a.qty, i.stock) } : i));
    case 'remove':
      return state.filter((i) => i.productId !== a.productId);
    case 'clear':
      return [];
  }
}

function load(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

interface CartState {
  items: CartItem[];
  count: number;
  totalCents: number;
  currency: string;
  add: (item: Omit<CartItem, 'quantity'>, qty?: number) => void;
  setQty: (productId: number, qty: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
}

const Ctx = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* armazenamento cheio ou bloqueado: o carrinho continua em memória */
    }
  }, [items]);

  const value = useMemo<CartState>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      // Apenas para mostrar: o servidor recalcula o total com os preços reais.
      totalCents: items.reduce((n, i) => n + i.priceCents * i.quantity, 0),
      currency: items[0]?.currency ?? 'MZN',
      add: (item, qty = 1) => dispatch({ type: 'add', item, qty }),
      setQty: (productId, qty) => dispatch({ type: 'setQty', productId, qty }),
      remove: (productId) => dispatch({ type: 'remove', productId }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [items],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useCart fora de CartProvider');
  return v;
}
