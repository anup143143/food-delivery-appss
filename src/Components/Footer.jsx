import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faPhone, 
  faEnvelope,
  faCheckCircle
} from '@fortawesome/free-solid-svg-icons';
import { 
  faFacebook, 
  faTwitter, 
  faInstagram, 
  faYoutube 
} from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    
    // Basic email validation
    if (!email) {
      setError('Please enter your email address');
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    
    // If validation passes
    setError('');
    setSubscribed(true);
    setEmail('');
    
    // Reset success message after 3 seconds
    setTimeout(() => {
      setSubscribed(false);
    }, 3000);
  };



  return (
    <footer className="modern-footer">
      <div className="footer-container">
        {/* Section 1: Logo, About, Contact */}
        <div className="footer-section">
          <div className="footer-logo">
            <h2>FoodExpress</h2>
            <p className="footer-about">
              Bringing delicious meals to your doorstep since 2010. 
              Our mission is to provide quality food with fast delivery.
            </p>
          </div>
          
          <div className="contact-info">
            <div className="contact-item">
              <FontAwesomeIcon icon={faHome} className='contact-icon'/>
              <span>123 Food Street, Mumbai, India</span>
            </div>
            <div className="contact-item">
              <FontAwesomeIcon icon={faPhone} className='contact-icon' />
              <span>+91 98765 43210</span>
            </div>
            <div className="contact-item">
              <FontAwesomeIcon icon={faEnvelope} className='contact-icon'/>
              <span>contact@foodexpress.com</span>
            </div>
          </div>
          
          <div className="social-media">
            <a href="#"><FontAwesomeIcon icon={faFacebook} className='social-icon'/></a>
            <a href="#"><FontAwesomeIcon icon={faTwitter} className='social-icon'/></a>
            <a href="#"><FontAwesomeIcon icon={faYoutube} className='social-icon'/></a>
            <a href="#"><FontAwesomeIcon icon={faInstagram} className='social-icon'/></a>
          </div>
        </div>

     
        <div className="footer-section">
          <h3 className="section-title">Quick Links</h3>
          <div className="footer-divider"></div>
          <nav className="navbar2">
            <ul className="nav-links2">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/restaurant">Restaurant</Link></li>
              <li><Link to="/offers">Offers</Link></li>
              <li><Link to="/my-orders">My orders</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
        </div>

        {/* Section 3: Opening Hours */}
        <div className="footer-section">
          <h3 className="section-title">Opening Hours</h3>
          <div className="footer-divider"></div>
          <div className="opening-hours">
            <div className="hours-item">
              <span>Monday - Friday</span>
              <span>9:00 AM - 10:00 PM</span>
            </div>
            <div className="hours-item">
              <span>Saturday</span>
              <span>10:00 AM - 11:00 PM</span>
            </div>
            <div className="hours-item">
              <span>Sunday</span>
              <span>10:00 AM - 9:00 PM</span>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="section-title">Newsletter</h3>
          <div className="footer-divider"></div>
          <p className="newsletter-text">
            Subscribe to our newsletter for special offers and updates
          </p>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="newsletter-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="newsletter-btn">
              Subscribe
            </button>
            
            {/* Success message */}
            {subscribed && (
              <div className="success-message">
                <FontAwesomeIcon icon={faCheckCircle} className="success-icon" />
                <span>Subscribed successfully!</span>
              </div>
            )}
            
            {/* Error message */}
            {error && <div className="error-message">{error}</div>}
          </form>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="copyright-section">
        <p>&copy; {new Date().getFullYear()} FoodExpress. All Rights Reserved.</p>
      </div>
    </footer>
  );
};


export default Footer;