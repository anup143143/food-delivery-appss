import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faSearch, faShoppingCart } from '@fortawesome/free-solid-svg-icons';

export const Header = ({
    cartCount,
    cartItems = [],
    removeFromCart,
    allDishes = [],
    addToCart
}) => {
    const [cartVisible, setCartVisible] = useState(false);
    const [menuVisible, setMenuVisible] = useState(false);
    const [showAlert, setShowAlert] = useState(false);

    const toggleCart = () => {
        setCartVisible(!cartVisible);
        // Close menu if open when opening cart
        if (menuVisible) setMenuVisible(false);
    };

    const toggleMenu = () => {
        setMenuVisible(!menuVisible);
        // Close cart if open when opening menu
        if (cartVisible) setCartVisible(false);
    };

    const handleCheckout = () => {
        setShowAlert(true);
        // Hide the alert after 3 seconds
        setTimeout(() => setShowAlert(false), 3000);
    };

    const handleRemove = (itemId) => {
        if (removeFromCart) {
            removeFromCart(itemId);
        }
    };

    const closeAll = () => {
        setMenuVisible(false);
        setCartVisible(false);
    };

    return (
        <>
            {/* Header Section */}
            <header className="header">
                <div className="logo">
                    <Link to="/" onClick={closeAll}>FoodExpress</Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="navbar">
                    <ul className="nav-links">
                        <li><Link to="/" onClick={closeAll}>Home</Link></li>
                        <li><Link to="/about" onClick={closeAll}>About</Link></li>
                        <li><Link to="/restaurant" onClick={closeAll}>Restaurant</Link></li>
                        <li><Link to="/offers" onClick={closeAll}>Offers</Link></li>
                        <li><Link to="/my-orders" onClick={closeAll}>My orders</Link></li>
                        <li><Link to="/contact" onClick={closeAll}>Contact</Link></li>
                    </ul>
                </nav>

                <div className="header-right">
                    <form className="search-box">
                        <input
                            type="text"
                            placeholder="Search Your Food"
                        />
                        <button type="submit">
                            <FontAwesomeIcon icon={faSearch} />
                        </button>
                    </form>

                    <div className="user-actions">
                        <div className="cart-icon" onClick={toggleCart}>
                            <FontAwesomeIcon icon={faShoppingCart} />
                            <span className="cart-count">{cartCount}</span>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <div className="menu-bar" onClick={toggleMenu}>
                    <FontAwesomeIcon
                        icon={menuVisible ? faTimes : faBars}
                        className="menu-icon"
                    />
                </div>
            </header>

            {/* Mobile Menu Sidebar */}
            <div className={`mobile-menu ${menuVisible ? 'visible' : ''}`}>
                <button className="mobile-close-btn" onClick={toggleMenu}>
                    <FontAwesomeIcon icon={faTimes} />
                </button>

                <ul className="mobile-nav-links">
                    <li><Link to="/" onClick={closeAll}>Home</Link></li>
                    <li><Link to="/about" onClick={closeAll}>About</Link></li>
                    <li><Link to="/restaurant" onClick={closeAll}>Restaurant</Link></li>
                    <li><Link to="/offers" onClick={closeAll}>Offers</Link></li>
                    <li><Link to="/my-orders" onClick={closeAll}>My orders</Link></li>
                    <li><Link to="/contact" onClick={closeAll}>Contact</Link></li>
                </ul>
            </div>

            {/* Cart Sidebar */}
            <div className={`cart-sidebar ${cartVisible ? 'visible' : ''}`}>
                <div className="cart-header">
                    <h3>Your Cart ({cartItems.length})</h3>
                    <button className="close-btn" onClick={toggleCart}>×</button>
                </div>

                <div className="cart-content">
                    {cartItems.length === 0 ? (
                        <p className="empty-cart">Your cart is empty</p>
                    ) : (
                        <ul className="cart-items">
                            {cartItems.map((item) => (
                                <li key={item.id} className="cart-item">
                                    <img src={item.image} alt={item.name} width="80" />
                                    <div className="item-info">
                                        <h4>{item.name}</h4>
                                        <p>Price: ₹{item.price}</p>
                                        <p>Quantity: {item.quantity}</p>
                                        <button
                                            className="remove-btn"
                                            onClick={() => handleRemove(item.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Total:</span>
                            <span>₹{cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)}</span>
                        </div>
                        <button className="checkout-btn" onClick={handleCheckout}>
                            Proceed to Checkout
                        </button>
                        {showAlert && (
                            <div className="checkout-alert">
                                Checkout is currently disabled
                            </div>
                        )}
                    </div>
                )}
            </div>
        </>
    );
};

export default Header;