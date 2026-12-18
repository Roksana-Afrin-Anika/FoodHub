import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

// Demo price, always the same for the same meal
export const getPrice = (id) =>
  Number((5 + (Number(id) % 10) + 0.99).toFixed(2));

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("foodhub-cart")) || [];
    } catch {
      return [];
    }
  });

  // Keep the cart after a page refresh
  useEffect(() => {
    try {
      localStorage.setItem("foodhub-cart", JSON.stringify(items));
    } catch {}
  }, [items]);

  const addItem = (meal) =>
    setItems((prev) => {
      const found = prev.find((i) => i.id === meal.idMeal);
      if (found) {
        return prev.map((i) =>
          i.id === meal.idMeal ? { ...i, qty: i.qty + 1 } : i,
        );
      }
      return [
        ...prev,
        {
          id: meal.idMeal,
          name: meal.strMeal,
          thumb: meal.strMealThumb,
          price: getPrice(meal.idMeal),
          qty: 1,
        },
      ];
    });

  const increase = (id) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)),
    );

  const decrease = (id) =>
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0),
    );

  const removeItem = (id) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        increase,
        decrease,
        removeItem,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
