import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  // Dummy data for now - we will connect this to your backend later
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Olive Vertical-Channel Headboard",
      price: 2899,
      quantity: 1,
      size: "Queen",
      color: "Olive Green",
      image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Linen Cloud King Bed",
      price: 6499,
      quantity: 1,
      size: "King",
      color: "Soft Linen",
      image: "https://images.unsplash.com/photo-1522771731478-44eb10e5c123?q=80&w=800&auto=format&fit=crop",
    }
  ]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  return (
    <CartContext.Provider
      value={{
        isCartOpen,
        openCart,
        closeCart,
        cartItems,
        cartCount,
        cartTotal,
        removeItem,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);