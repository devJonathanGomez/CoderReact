import React, { createContext, useContext, useMemo, useState, useEffect } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (e) {
      // ignore storage errors
    }
  }, [cart]);

  const addItem = (product, quantity) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);
      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...currentCart, { ...product, quantity }];
    });
  };

  const removeItem = (itemId) =>
    setCart((currentCart) => currentCart.filter((item) => item.id !== itemId));
  const updateItemQuantity = (itemId, quantity) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) }
          : item,
      ),
    );
  };

  const clearCart = () => setCart([]);

  const getItemQuantity = (itemId) =>
    cart.find((item) => item.id === itemId)?.quantity ?? 0;

  const value = useMemo(() => {
    const totalUnits = cart.reduce((total, item) => total + item.quantity, 0);
    const totalPrice = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
    return {
      cart,
      addItem,
      updateItemQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
      totalUnits,
      totalPrice,
    };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
}
