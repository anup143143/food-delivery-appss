import React, { useState } from 'react';
import { useLocation, useNavigate, useOutletContext } from 'react-router-dom'; // ✅ added
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus, faShoppingCart, faHeart, faShare } from '@fortawesome/free-solid-svg-icons';
import Footer from './Footer';

export const ProductDetails = () => {
    const { addToCart } = useOutletContext(); // ✅ FIX
    const location = useLocation();
    const navigate = useNavigate();
    const item = location.state?.item || {};
    
    const [quantity, setQuantity] = useState(1);
    const [isAdded, setIsAdded] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const incrementQuantity = () => {
        setQuantity(prev => prev + 1);
    };

    const decrementQuantity = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    const handleAddToCart = () => {
        if (addToCart) {
            addToCart(item, quantity); // ✅ now working
        }
        
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
        
        console.log('Added to cart:', { ...item, quantity });
    };

    const handleWishlist = () => {
        setIsWishlisted(!isWishlisted);
        console.log('Added to wishlist:', item.name);
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: item.name,
                text: item.description,
                url: window.location.href,
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    };

    if (!item || Object.keys(item).length === 0) {
        return (
            <div className="product-details-container">
                <div className="no-item-message">
                    <h2>No item selected</h2>
                    <p>Please select a dish from the restaurant menu.</p>
                    <button onClick={() => navigate('/restaurant')} className="browse-btn">
                        Browse Restaurants
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
        <div className="product-details-container">
            <div className="dish-image-section">
                <img src={item.image} alt={item.name} className="dish-image" />
                {item.veg ? (
                    <div className="veg-badge">🟢 Vegetarian</div>
                ) : (
                    <div className="nonveg-badge">🔴 Non-Vegetarian</div>
                )}
                {item.bestSeller && (
                    <div className="best-seller-badge">⭐ Best Seller</div>
                )}
            </div>
            
            <div className="dish-info-section">
                <div className="dish-header">
                    <h1>{item.name}</h1>
                    <div className="restaurant-info">
                        <span className="restaurant-name">{item.restaurantName || "Restaurant"}</span>
                        <span className="category-badge">{item.category}</span>
                    </div>
                </div>
                
                <div className="rating-section">
                    <span className="rating">⭐ {item.rating || 4.5}</span>
                    <span className="reviews">({item.reviews || 128} reviews)</span>
                </div>
                
                <p className="description">{item.description}</p>
                
                <div className="details-grid">
                    <div className="detail-item">
                        <strong>⏱️ Prep Time</strong>
                        <span>{item.preparationTime || "20-25 mins"}</span>
                    </div>
                    <div className="detail-item">
                        <strong>🍽️ Serving Size</strong>
                        <span>{item.servingSize || "1-2 people"}</span>
                    </div>
                    {item.nutritionalInfo && (
                        <div className="detail-item full-width">
                            <strong>🔥 Nutritional Info</strong>
                            <span>
                                Calories: {item.nutritionalInfo.calories} | 
                                Protein: {item.nutritionalInfo.protein} | 
                                Carbs: {item.nutritionalInfo.carbs} | 
                                Fat: {item.nutritionalInfo.fat}
                            </span>
                        </div>
                    )}
                    <div className="detail-item full-width">
                        <strong>🥗 Ingredients</strong>
                        <span>{item.ingredients ? item.ingredients.join(', ') : "Fresh ingredients"}</span>
                    </div>
                </div>
                
                <div className="price-section">
                    <div className="price">
                        <span className="current-price">₹{item.price}</span>
                        {item.originalPrice && (
                            <span className="original-price">₹{item.originalPrice}</span>
                        )}
                        {item.discount && (
                            <span className="discount-badge">{item.discount} OFF</span>
                        )}
                    </div>
                    
                    <div className="quantity-selector">
                        <button 
                            className="quantity-btn" 
                            onClick={decrementQuantity}
                            disabled={quantity <= 1}
                        >
                            <FontAwesomeIcon icon={faMinus} />
                        </button>
                        <span className="quantity-value">{quantity}</span>
                        <button className="quantity-btn" onClick={incrementQuantity}>
                            <FontAwesomeIcon icon={faPlus} />
                        </button>
                    </div>
                    
                    <button 
                        className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
                        onClick={handleAddToCart}
                    >
                        <FontAwesomeIcon icon={faShoppingCart} />
                        {isAdded ? 'Added to Cart!' : `Add to Cart • ₹${item.price * quantity}`}
                    </button>
                    
                    <div className="action-buttons">
                        <button 
                            className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                            onClick={handleWishlist}
                        >
                            <FontAwesomeIcon icon={faHeart} /> 
                            {isWishlisted ? 'Saved' : 'Save'}
                        </button>
                        <button className="share-btn" onClick={handleShare}>
                            <FontAwesomeIcon icon={faShare} /> Share
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <Footer/>
    </>
    );

    
};


export default ProductDetails;