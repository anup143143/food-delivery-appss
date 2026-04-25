import React, { useState, useEffect, useMemo } from 'react';
import FoodItemCard from './FoodItemCard';
import Footer from './Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { useLocation, useNavigate } from 'react-router-dom';

/* ===================== IMAGES ===================== */
import WopperImg from '../assets/Whopper burger.jpg';
import veggieImg from '../assets/Veggie Burger.jpg';
import cheesburgerImg from '../assets/Cheeseburger.jpg';
import burgerkingImg from '../assets/burger king.jpg';

import puzzaimg from '../assets/Puzza hut.jpg';
import Margheritaimg from '../assets/Margherita.jpg';
import Pepperoniimg from '../assets/Pepperoni pizza.jpg';
import vegimg from '../assets/Veg Supreme.jpg';

import pastaimg from '../assets/pasta.jpg';
import Carbonaraimg from '../assets/Carbonara pasta.jpg';
import PenneArrabiataimg from '../assets/Penne Arrabiata pasta.jpg';

import sushiimg from '../assets/sushi.jpg';
import dragonrollimg from '../assets/Dragon Roll.jpg';
import californiaRollimg from '../assets/California Roll.jpg';
import vegetablerollimg from '../assets/Vegetable Roll.jpg';

import curryimg from '../assets/Curry.jpg';
import chanaimg from '../assets/Chana Masala.jpg';
import butterimg from '../assets/Butter Chicken.jpg';
import pannerimg from '../assets/panner tika masala.jpg';

import Tacosimg from '../assets/Tacos.jpg';
import beefsimg from '../assets/Beef Ta.jpg';
import vegtacosimg from '../assets/Veg Tacos.jpg';
import fishimg from '../assets/Fish Tacos.jpg';

import desertimg from '../assets/Desserts.jpg';
import gulabjamunimg from '../assets/Gulab Jamun.jpg';
import chocolateimg from '../assets/Chocolate Lava Cake.jpg';
import Tiramisuimg from '../assets/Tiramisu.jpg';

import sidesimg from '../assets/Sides.jpg';
import garlicimg from '../assets/Garlic Butter Prawns.jpg';
import onionimg from '../assets/Onion Rings.jpg';
import franchimg from '../assets/French Fries.jpg';

/* ===================== DATA ===================== */

const staticRestaurantData = [
  {
    id: 1,
    name: "Burger King",
    cuisine: "American",
    rating: 4.3,
    deliveryTime: "25 mins",
    image: burgerkingImg,
    items: [
      {
        id: 101,
        name: "Whopper",
        price: 199,
        rating: 4.5,
        veg: false,
        category: "Burgers",
        image: WopperImg,
        description: "Flame-grilled burger with fresh veggies.",
        ingredients: ["Beef", "Tomato", "Onion"],
        preparationTime: "15 mins",
        restaurantName: "Burger King"
      },
      {
        id: 102,
        name: "Veggie Burger",
        price: 179,
        rating: 4.2,
        veg: true,
        category: "Burgers",
        image: veggieImg,
        description: "Healthy veg burger.",
        ingredients: ["Veg patty"],
        preparationTime: "12 mins",
        restaurantName: "Burger King"
      },
      {
        id: 103,
        name: "Cheeseburger",
        price: 169,
        rating: 4.3,
        veg: false,
        category: "Burgers",
        image: cheesburgerImg,
        description: "Cheesy juicy burger.",
        ingredients: ["Cheese"],
        preparationTime: "10 mins",
        restaurantName: "Burger King"
      }
    ]
  },

  {
    id: 2,
    name: "Pizza Hut",
    cuisine: "Italian",
    rating: 4.5,
    deliveryTime: "30 mins",
    image: puzzaimg,
    items: [
      {
        id: 201,
        name: "Margherita",
        price: 299,
        rating: 4.7,
        veg: true,
        category: "Pizza",
        image: Margheritaimg,
        description: "Classic cheese pizza.",
        ingredients: ["Cheese"],
        preparationTime: "20 mins",
        restaurantName: "Pizza Hut"
      },
      {
        id: 202,
        name: "Pepperoni",
        price: 349,
        rating: 4.6,
        veg: false,
        category: "Pizza",
        image: Pepperoniimg,
        description: "Spicy pepperoni pizza.",
        ingredients: ["Pepperoni"],
        preparationTime: "20 mins",
        restaurantName: "Pizza Hut"
      },
      {
        id: 203,
        name: "Veg Supreme",
        price: 329,
        rating: 4.5,
        veg: true,
        category: "Pizza",
        image: vegimg,
        description: "Loaded veggie pizza.",
        ingredients: ["Veggies"],
        preparationTime: "20 mins",
        restaurantName: "Pizza Hut"
      }
    ]
  },

  {
    id: 3,
    name: "Pasta Palace",
    cuisine: "Italian",
    rating: 4.4,
    deliveryTime: "20 mins",
    image: pastaimg,
    items: [
      {
        id: 301,
        name: "Alfredo Pasta",
        price: 249,
        rating: 4.4,
        veg: true,
        category: "Pasta",
        image: pastaimg,
        description: "Creamy pasta.",
        ingredients: ["Cream"],
        preparationTime: "15 mins",
        restaurantName: "Pasta Palace"
      },
      {
        id: 302,
        name: "Carbonara",
        price: 269,
        rating: 4.6,
        veg: false,
        category: "Pasta",
        image: Carbonaraimg,
        description: "Italian pasta.",
        ingredients: ["Egg"],
        preparationTime: "15 mins",
        restaurantName: "Pasta Palace"
      },
      {
        id: 303,
        name: "Arrabiata",
        price: 229,
        rating: 4.3,
        veg: true,
        category: "Pasta",
        image: PenneArrabiataimg,
        description: "Spicy pasta.",
        ingredients: ["Tomato"],
        preparationTime: "15 mins",
        restaurantName: "Pasta Palace"
      }
    ]
  },

  {
    id: 4,
    name: "Tokyo Sushi",
    cuisine: "Japanese",
    rating: 4.6,
    deliveryTime: "25 mins",
    image: sushiimg,
    items: [
      {
        id: 401,
        name: "Dragon Roll",
        price: 399,
        category: "Sushi",
        image: dragonrollimg,
        description: "Premium sushi roll.",
        preparationTime: "10 mins",
        restaurantName: "Tokyo Sushi"
      },
      {
        id: 402,
        name: "California Roll",
        price: 349,
        category: "Sushi",
        image: californiaRollimg,
        description: "Crab sushi.",
        preparationTime: "10 mins",
        restaurantName: "Tokyo Sushi"
      },
      {
        id: 403,
        name: "Veg Roll",
        price: 299,
        category: "Sushi",
        image: vegetablerollimg,
        description: "Veg sushi.",
        preparationTime: "10 mins",
        restaurantName: "Tokyo Sushi"
      }
    ]
  },

  {
    id: 5,
    name: "Curry Palace",
    cuisine: "Indian",
    rating: 4.5,
    deliveryTime: "30 mins",
    image: curryimg,
    items: [
      {
        id: 501,
        name: "Butter Chicken",
        price: 399,
        category: "Curry",
        image: butterimg,
        description: "Rich creamy curry.",
        preparationTime: "25 mins",
        restaurantName: "Curry Palace"
      },
      {
        id: 502,
        name: "Chana Masala",
        price: 249,
        category: "Curry",
        image: chanaimg,
        description: "Spicy chickpea curry.",
        preparationTime: "20 mins",
        restaurantName: "Curry Palace"
      },
      {
        id: 503,
        name: "Paneer Tikka",
        price: 299,
        category: "Curry",
        image: pannerimg,
        description: "Paneer gravy.",
        preparationTime: "20 mins",
        restaurantName: "Curry Palace"
      }
    ]
  },

  {
    id: 6,
    name: "Mexican Grill",
    cuisine: "Mexican",
    rating: 4.4,
    deliveryTime: "20 mins",
    image: Tacosimg,
    items: [
      { id: 601, name: "Beef Tacos", price: 299, category: "Tacos", image: beefsimg, description: "Beef tacos", preparationTime: "10 mins" },
      { id: 602, name: "Veg Tacos", price: 249, category: "Tacos", image: vegtacosimg, description: "Veg tacos", preparationTime: "10 mins" },
      { id: 603, name: "Fish Tacos", price: 319, category: "Tacos", image: fishimg, description: "Fish tacos", preparationTime: "10 mins" }
    ]
  },

  {
    id: 7,
    name: "Dessert Haven",
    cuisine: "Desserts",
    rating: 4.6,
    deliveryTime: "15 mins",
    image: desertimg,
    items: [
      { id: 701, name: "Gulab Jamun", price: 149, category: "Desserts", image: gulabjamunimg, description: "Sweet dessert", preparationTime: "5 mins" },
      { id: 702, name: "Lava Cake", price: 199, category: "Desserts", image: chocolateimg, description: "Chocolate cake", preparationTime: "10 mins" },
      { id: 703, name: "Tiramisu", price: 249, category: "Desserts", image: Tiramisuimg, description: "Italian dessert", preparationTime: "10 mins" }
    ]
  },

  {
    id: 8,
    name: "Snack Corner",
    cuisine: "Fast Food",
    rating: 4.3,
    deliveryTime: "15 mins",
    image: sidesimg,
    items: [
      { id: 801, name: "Garlic Prawns", price: 349, category: "Sides", image: garlicimg, description: "Prawns", preparationTime: "10 mins" },
      { id: 802, name: "Onion Rings", price: 149, category: "Sides", image: onionimg, description: "Crispy rings", preparationTime: "8 mins" },
      { id: 803, name: "French Fries", price: 129, category: "Sides", image: franchimg, description: "Fries", preparationTime: "8 mins" }
    ]
  }
];

/* ===================== COMPONENT ===================== */

const RestaurantList = ({ addToCart }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const category = searchParams.get('category');

  const filteredRestaurants = useMemo(() => {
    if (!category) return staticRestaurantData;

    return staticRestaurantData
      .map(r => ({
        ...r,
        items: r.items.filter(i => i.category.toLowerCase() === category.toLowerCase())
      }))
      .filter(r => r.items.length > 0);
  }, [category]);

  const handleItemClick = (item) => {
    navigate(`/product-details/${item.id}`, { state: { item } });
  };

  return (
    <>
      <div className="restaurant-list">

        <h1 className="restaurant-title">
          {category ? `${category} Items` : "All Restaurants"}
        </h1>

        {filteredRestaurants.map(restaurant => (
          <div key={restaurant.id} className="restaurant-card">

            <div
              className="restaurant-header"
              style={{ backgroundImage: `url(${restaurant.image})` }}
            >
              <h2>{restaurant.name}</h2>
            </div>

            <div className="food-items">
              {restaurant.items.map(item => (
                <div key={item.id} onClick={() => handleItemClick(item)}>
                  <FoodItemCard item={item} addToCart={addToCart} />
                </div>
              ))}
            </div>

          </div>
        ))}

      </div>

     
    </>
  );
};

export default RestaurantList;