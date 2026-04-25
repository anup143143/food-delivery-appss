import React from "react";

const Cart = ({ cartItems, removeFromCart }) => {
  // Calculate total price
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item, index) => (
              <li key={item.id || index} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img src={item.image} alt={item.name} style={{ width: "50px", height: "50px" }} />
                <span>{item.name} - ₹{item.price} x {item.quantity}</span>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
          <button onClick={() => alert("Proceeding to Checkout")} style={{ padding: "10px", marginTop: "10px" }}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
