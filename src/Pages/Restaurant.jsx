import React from 'react';
import RestaurantList from '../Components/RestaurantList';
import { useOutletContext } from 'react-router-dom';
import Footer from '../Components/Footer';

export const Restaurant = () => {
  const { addToCart } = useOutletContext();

  return (
    <>
      <RestaurantList addToCart={addToCart} />
      <Footer/>
    </>
  );
};

export default Restaurant;