import React from 'react';

const FoodItemCard = ({ item, addToCart }) => {
  return (
    <div className="food-item-card">
      <img src={item.image} alt={item.name} className="food-item-image" />
      <div className="food-item-details">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <p>Price: ${item.price}</p>
        <button onClick={() => addToCart(item)}>Add to Cart</button>
      </div>
    </div>
  );
};

export default FoodItemCard;