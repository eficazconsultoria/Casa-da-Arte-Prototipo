import React, { createContext, useContext, useState, useCallback } from "react";

export interface CartItem {
  productId: string;
  nome: string;
  preco: number;
  quantidade: number;
  imagem: string;
  variacao?: number; // numero do pincel
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variacao?: number) => void;
  updateQuantity: (productId: string, quantidade: number, variacao?: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  coupon: string;
  setCoupon: (c: string) => void;
  couponDiscount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState("");

  const addItem = useCallback((item: CartItem) => {
    setItems(prev => {
      const key = `${item.productId}-${item.variacao ?? ""}`;
      const existing = prev.find(i => `${i.productId}-${i.variacao ?? ""}` === key);
      if (existing) {
        return prev.map(i => `${i.productId}-${i.variacao ?? ""}` === key
          ? { ...i, quantidade: i.quantidade + item.quantidade } : i);
      }
      return [...prev, item];
    });
  }, []);

  const removeItem = useCallback((productId: string, variacao?: number) => {
    setItems(prev => prev.filter(i => !(i.productId === productId && i.variacao === variacao)));
  }, []);

  const updateQuantity = useCallback((productId: string, quantidade: number, variacao?: number) => {
    if (quantidade <= 0) { removeItem(productId, variacao); return; }
    setItems(prev => prev.map(i =>
      i.productId === productId && i.variacao === variacao ? { ...i, quantidade } : i
    ));
  }, [removeItem]);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((s, i) => s + i.quantidade, 0);
  const totalPrice = items.reduce((s, i) => s + i.preco * i.quantidade, 0);
  const couponDiscount = coupon.toUpperCase() === "ARTE10" ? totalPrice * 0.1 : 0;

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice, coupon, setCoupon, couponDiscount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
