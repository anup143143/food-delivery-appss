import React, { useEffect } from 'react';
import { Link,useNavigate } from 'react-router-dom';

import WopperImg from '../assets/Whopper burger.jpg';
import puzzaimg from '../assets/Puzza hut.jpg';
import pastaimg from '../assets/pasta.jpg';
import sushiimg from '../assets/sushi.jpg';
import curryimg  from '../assets/Curry.jpg';
import Tacosimg  from '../assets/Tacos.jpg';
import desertimg  from '../assets/Desserts.jpg';
import garlicsimg  from '../assets/Garlic Butter Prawns.jpg';
import slideimg  from '../assets/Sides.jpg';


export const CategoryList = () => {
 
    const categories = [
        {
          id: 1,
          name: 'Burgers',
          image: WopperImg,
          query: 'burgers'
        },
        {
          id: 2,
          name: 'Pizza',
          image: puzzaimg,
          query: 'pizza'
        },
        {
          id: 3,
          name: 'Pasta',
          image: pastaimg,
          query: 'pasta'
        },
        {
          id: 4,
          name: 'Sushi',
          image: sushiimg,
          query: 'sushi'
        },
        {
          id: 5,
          name: 'Curry',
          image: curryimg,
          query: 'curry'
        },
        {
          id: 6,
          name: 'Tacos',
          image: Tacosimg,
          query: 'Tacos'
        },
        {
          id: 7,
          name: 'Desserts',
          image: desertimg,
          query: 'desserts'
        },
        {
          id: 8,
          name: 'Sides',
          image: slideimg,
          query: 'sides'
        }
      ];


      useEffect(() => {
        window.scrollTo(0, 0); // Scroll to top when component mounts
      }, [location.pathname]); // Re-run when URL changes
      const specialOffers = [
        {
            id: 1,
            name: "Truffle Pasta",
            restaurant: "Italian Bistro",
            price: 499,
            discount: "20% OFF",
            image: pastaimg,
            description: "Creamy pasta with authentic black truffle shavings"
          },
          {
            id: 2,
            name: "Sushi Platter",
            restaurant: "Tokyo Sushi",
            price: 699,
            discount: "15% OFF",
            image: sushiimg,
            description: "Chef's selection of 12 premium sushi pieces"
          },
          {
            id: 3,
            name: "Gourmet Burger",
            restaurant: "Burger Lounge",
            price: 349,
            discount: "25% OFF",
            image:WopperImg,
            description: "Wagyu beef patty with aged cheddar and truffle aioli"
          },
          {
            id: 4,
            name: "Butter Chicken",
            restaurant: "Curry Palace",
            price: 399,
            discount: "30% OFF",
            image: curryimg,
            description: "Classic butter chicken with garlic naan"
          },
          {
            id: 5,
            name: "Chocolate Lava Cake",
            restaurant: "Dessert Haven",
            price: 199,
            discount: "10% OFF",
            image: desertimg,
            description: "Warm chocolate cake with molten center and vanilla ice cream"
          },
          {
            id: 6,
            name: "Taco Fiesta Platter",
            restaurant: "Mexican Grill",
            price: 449,
            discount: "18% OFF",
            image: Tacosimg,
            description: "Assorted tacos with guacamole and salsa"
          },
          {
            id: 7,
            name: "Margherita Pizza",
            restaurant: "Wood Fire Pizza",
            price: 399,
            discount: "22% OFF",
            image:puzzaimg,
            description: "Classic pizza with fresh basil and buffalo mozzarella"
          },
          {
            id: 8,
            name: "Garlic Butter Prawns",
            restaurant: "Seafood Delight",
            price: 549,
            discount: "12% OFF",
            image: garlicsimg,
            description: "Jumbo prawns in garlic butter sauce with lemon zest"
          }
      ];
      const navigate = useNavigate();

      const handleCategoryClick = (query) => {
        navigate(`/restaurant?category=${query}`);
        
      };

      const handleClick =(e)=>{
        e.preventDefault()
        navigate(`/restaurant`);

      }

  return (
    <>
    <div className="category-list">
      <h1>Food Categories</h1>
      <p>Craving something specific? <br />Pick your pleasure!</p>
      <div className="categories-grid">
        {categories.map(category => (
          <div 
            key={category.id} 
            className="category-card"
            onClick={() => handleCategoryClick(category.query)}
          >
            <div 
              className="category-image"
              style={{ backgroundImage: `url(${category.image})` }}
            ></div>
            <h3>{category.name}</h3>
          </div>
        ))}
      </div>

      <div className="category-page">
      {/* Banner Section */}
      <div className="delivery-banner">
        <div className="banner-content">
          <h2>Online Food Delivery Service</h2>
          <p>Get your favorite meals delivered to your doorstep in under 30 minutes</p>
          <Link to="/restaurant">
          <button className="order-now-btn"
           onClick={handleClick}>Order Now</button>
           </Link>
        </div>
      </div>

      {/* Special Offers Section */}
      <div className="special-offers">
        <h2>Today's Special Offers</h2>
        <div className="offers-grid">
          {specialOffers.map(offer => (
            <div key={offer.id} className="offer-card">
              <div 
                className="offer-image"
                style={{ backgroundImage: `url(${offer.image})` }}
              >
                <div className="offer-badge">{offer.discount}</div>
              </div>
              <div className="offer-details">
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
      
    </div>


    

    
    </>
  );
};

export default CategoryList;