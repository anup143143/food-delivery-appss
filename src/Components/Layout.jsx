import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../Components/Header";

const Layout = () => {
  const [cartItems, setCartItems] = useState([]);

  // ✅ ADD TO CART
  const addToCart = (item, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);

      if (existing) {
        return prev.map((i) =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      } else {
        return [...prev, { ...item, quantity }];
      }
    });
  };

  // ✅ REMOVE
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ COUNT
  const cartCount = cartItems.reduce((t, i) => t + i.quantity, 0);

  return (
    <>
      <Header
        cartCount={cartCount}
        cartItems={cartItems}
        removeFromCart={removeFromCart}
      />

      {/* 🔥 IMPORTANT */}
      <Outlet context={{ addToCart }} />
    </>
  );
};

export default Layout;