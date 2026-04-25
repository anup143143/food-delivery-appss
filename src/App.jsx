import React, { useState } from 'react';
import Header from './Components/Header';
import RestaurantList from './Components/RestaurantList';
import Cart from './Components/Cart';

function App() {
  const [cartItems, setCartItems] = useState([]);

  // ✅ ADD TO CART FIXED
  const addToCart = (item, quantity = 1) => {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);

      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: cartItem.quantity + quantity,
                totalPrice: (cartItem.quantity + quantity) * Number(item.price),
              }
            : cartItem
        );
      } else {
        return [
          ...prevCart,
          {
            ...item,
            price: Number(item.price),
            quantity: quantity,
            totalPrice: Number(item.price) * quantity,
          },
        ];
      }
    });
  };

  // ✅ REMOVE
  const removeFromCart = (itemId) => {
    setCartItems((prevCart) =>
      prevCart.filter((item) => item.id !== itemId)
    );
  };

  // ✅ UPDATE QUANTITY
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity: newQuantity,
              totalPrice: Number(item.price) * newQuantity,
            }
          : item
      )
    );
  };

  // ✅ CLEAR CART
  const clearCart = () => {
    setCartItems([]);
  };

  // ✅ TOTAL PRICE
  const getCartTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  // ✅ TOTAL COUNT (Navbar)
  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <div className="app">

      {/* ✅ IMPORTANT FIX HERE */}
      <Header
        cartCount={getCartCount()}
        cartItems={cartItems}
        removeFromCart={removeFromCart}
      />

      <RestaurantList addToCart={addToCart} />

      <Cart
        cartItems={cartItems}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        clearCart={clearCart}
        getCartTotal={getCartTotal}
      />
    </div>
  );
}

export default App;