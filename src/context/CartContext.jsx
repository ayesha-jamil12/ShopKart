import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) =>
    setCart((items) =>
      items.find((i) => i.id === product.id)
        ? items.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...items, { ...product, qty: 1 }]
    );

  const changeQty = (id, amount) =>
    setCart((items) =>
      items
        .map((i) => (i.id === id ? { ...i, qty: i.qty + amount } : i))
        .filter((i) => i.qty > 0)
    );

  const removeItem = (id) => setCart((items) => items.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);

  const count = cart.reduce((sum, { qty }) => sum + qty, 0);
  const total = cart.reduce((sum, { price, qty }) => sum + price * qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, changeQty, removeItem, clearCart, count, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
