import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CartProduct {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  quantity: number;
  selected?: boolean;
}

interface CartContextType {
  cart: CartProduct[];
  cartCount: number;
  addToCart: (product: CartProduct) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  updateQuantity: (id: number, quantity: number) => void;
  toggleItemSelection: (id: number) => void;
  selectAllItems: () => void;
  deselectAllItems: () => void;
  getSelectedItems: () => CartProduct[];
  getSelectedTotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartProduct[]>([]);
  
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: CartProduct) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + product.quantity } : item
        );
      }
      return [...prev, { ...product, quantity: product.quantity }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const toggleItemSelection = (id: number) => {
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const selectAllItems = () => {
    setCart(prev => prev.map(item => ({ ...item, selected: true })));
  };

  const deselectAllItems = () => {
    setCart(prev => prev.map(item => ({ ...item, selected: false })));
  };

  const getSelectedItems = () => {
    return cart.filter(item => item.selected);
  };

  const getSelectedTotal = () => {
    return cart
      .filter(item => item.selected)
      .reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ 
      cart,
      cartCount,
      addToCart, 
      removeFromCart, 
      clearCart, 
      updateQuantity,
      toggleItemSelection,
      selectAllItems,
      deselectAllItems,
      getSelectedItems,
      getSelectedTotal
    }}>
      {children}
    </CartContext.Provider>
  );
}; 