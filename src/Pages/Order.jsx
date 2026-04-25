import React, { useState } from 'react';
import Header from '../Components/Header';
import WopperImg from '../assets/Whopper burger.jpg';
import puzzaimg from '../assets/Puzza hut.jpg';
import pastaimg from '../assets/pasta.jpg';
import sushiimg from '../assets/sushi.jpg';
import curryimg from '../assets/Curry.jpg';
import Tacosimg from '../assets/Tacos.jpg';
import desertimg from '../assets/Desserts.jpg';
import garlicsimg from '../assets/Garlic Butter Prawns.jpg';
import slideimg from '../assets/Sides.jpg';
import Footer from '../Components/Footer';

export const Order = () => {
  const [categories] = useState([
    { id: 1, name: 'Burgers', image: WopperImg, query: 'burger', defaultPrice: 120 },
    { id: 2, name: 'Pizza', image: puzzaimg, query: 'pizza', defaultPrice: 200 },
    { id: 3, name: 'Pasta', image: pastaimg, query: 'pasta', defaultPrice: 150 },
    { id: 4, name: 'Sushi', image: sushiimg, query: 'sushi', defaultPrice: 250 },
    { id: 5, name: 'Curry', image: curryimg, query: 'curry', defaultPrice: 180 },
    { id: 6, name: 'Tacos', image: Tacosimg, query: 'taco', defaultPrice: 100 },
    { id: 7, name: 'Desserts', image: desertimg, query: 'dessert', defaultPrice: 80 },
    { id: 8, name: 'Sides', image: slideimg, query: 'side', defaultPrice: 50 }
  ]);

  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showCancelAlert, setShowCancelAlert] = useState(false);
  const [orderData, setOrderData] = useState({
    orderId: "KRKE" + Math.floor(1000 + Math.random() * 9000),
    status: "preparing",
    items: [],
    pricing: {
      subtotal: 0,
      deliveryFee: 30,
      tax: 0,
      total: 30
    }
  });

  const [newDish, setNewDish] = useState({
    price: "",
    quantity: 1,
    categoryQuery: "burger",
    specialInstructions: ""
  });

  const handleCategoryChange = (e) => {
    const selectedCategory = categories.find(cat => cat.query === e.target.value);
    setNewDish(prev => ({
      ...prev,
      categoryQuery: e.target.value,
      price: selectedCategory ? selectedCategory.defaultPrice : ""
    }));
  };

  const addNewDish = () => {
    if (!newDish.price) return;
    
    const dishToAdd = {
      id: orderData.items.length + 1,
      name: categories.find(cat => cat.query === newDish.categoryQuery)?.name || "Custom Item",
      price: parseInt(newDish.price),
      quantity: parseInt(newDish.quantity),
      categoryQuery: newDish.categoryQuery,
      specialInstructions: newDish.specialInstructions
    };

    setOrderData(prev => {
      const newSubtotal = prev.pricing.subtotal + (dishToAdd.price * dishToAdd.quantity);
      const newTax = Math.round(newSubtotal * 0.1);
      const newTotal = newSubtotal + prev.pricing.deliveryFee + newTax;
      
      return {
        ...prev,
        items: [...prev.items, dishToAdd],
        pricing: {
          ...prev.pricing,
          subtotal: newSubtotal,
          tax: newTax,
          total: newTotal
        }
      };
    });

    setShowOrderDetails(true);
    setNewDish(prev => ({
      price: prev.price,
      quantity: 1,
      categoryQuery: prev.categoryQuery,
      specialInstructions: ""
    }));
  };

  const getCategoryDetails = (query) => {
    return categories.find(cat => cat.query === query) || {};
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewDish(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCancelOrder = () => {
    setShowCancelAlert(true);
    setTimeout(() => {
      setShowCancelAlert(false);
      setOrderData({
        orderId: "KRKE" + Math.floor(1000 + Math.random() * 9000),
        status: "preparing",
        items: [],
        pricing: {
          subtotal: 0,
          deliveryFee: 30,
          tax: 0,
          total: 30
        }
      });
      setShowOrderDetails(false);
    }, 3000);
  };

  const handleCheckout = () => {
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  return (
    <>
  
      <div className="my-order-container">
        {/* Add New Dish Form */}
        <div className="add-dish-form">
          <h3>Create Your Order</h3>
          
          <div className="form-group">
            <label>Category:</label>
            <select 
              name="categoryQuery" 
              value={newDish.categoryQuery} 
              onChange={handleCategoryChange}
            >
              {categories.map(category => (
                <option key={category.id} value={category.query}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Price (₹):</label>
            <input 
              type="number" 
              name="price" 
              value={newDish.price} 
              onChange={handleInputChange} 
              placeholder="Enter price"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Quantity:</label>
            <input 
              type="number" 
              name="quantity" 
              value={newDish.quantity} 
              onChange={handleInputChange} 
              min="1" 
            />
          </div>

          <div className="form-group">
            <label>Special Instructions:</label>
            <input 
              type="text" 
              name="specialInstructions" 
              value={newDish.specialInstructions} 
              onChange={handleInputChange} 
              placeholder="Any special requests?" 
            />
          </div>

          <button onClick={addNewDish} className="btn add-dish-btn">
            Add Dish to Order
          </button>
        </div>

        {/* Order Details Section */}
        {showOrderDetails && (
          <div className="order-details-section">
            {/* Order Summary */}
            <div className="order-summary">
              <h2>Order #{orderData.orderId}</h2>
              <div className={`status-badge ${orderData.status.replace(/\s+/g, '-')}`}>
                {orderData.status}
              </div>
              <div className="order-meta">
                <p><strong>Order Date:</strong> {new Date().toLocaleDateString('en-IN')}</p>
                <p><strong>Estimated Delivery:</strong> {new Date(Date.now() + 60*60*1000).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>

            {/* Ordered Items */}
            <div className="ordered-items">
              <h3>Your Order</h3>
              {orderData.items.length === 0 ? (
                <p>No items added yet</p>
              ) : (
                <ul>
                  {orderData.items.map((item) => {
                    const category = getCategoryDetails(item.categoryQuery);
                    return (
                      <li key={item.id} className="order-item">
                        {category && (
                          <div className="category-tag">
                            <img src={category.image} alt={category.name} className="category-image" />
                            <span>{category.name}</span>
                          </div>
                        )}
                        <div className="item-details">
                          <span className="item-name">{item.quantity}x {item.name}</span>
                          <span className="item-price">₹{item.price * item.quantity}</span>
                        </div>
                        {item.specialInstructions && (
                          <div className="special-instructions">
                            <small>Note: {item.specialInstructions}</small>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="price-breakdown">
              <h3>Price Details</h3>
              <div className="price-row">
                <span>Subtotal</span>
                <span>₹{orderData.pricing.subtotal}</span>
              </div>
              <div className="price-row">
                <span>Delivery Fee</span>
                <span>₹{orderData.pricing.deliveryFee}</span>
              </div>
              <div className="price-row">
                <span>Tax (10%)</span>
                <span>₹{orderData.pricing.tax}</span>
              </div>
              <div className="price-row total">
                <span>Total</span>
                <span>₹{orderData.pricing.total}</span>
              </div>
            </div>

            {/* Order Actions */}
            <div className="order-actions">
              <button onClick={handleCancelOrder} className="btn cancel-btn">
                Cancel Order
              </button>
              {showCancelAlert && (
                <div className="checkout-alert cancel-alert">
                  Your order has been cancelled
                </div>
              )}
              <button onClick={handleCheckout} className="btn checkout-btn">
                Proceed to Checkout
              </button>
              {showAlert && (
                <div className="checkout-alert">
                  Checkout is currently disabled
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    
<Footer/>
    </>
  );
};

export default Order;