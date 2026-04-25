import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import backimg from '../assets/dish-Photoroom.png'

export const Hero =()=>{

    const [order,setorder] = useState('')
    const navigate = useNavigate();

    const handleclick =()=>{
        e.preventDefault()
        setorder('')
        navigate('/restaurant')
    }

    return(

        <>
        
        <div className="restaurant-app">
        {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h3>Welcome to</h3>
            <h1>FoodExpress</h1>
            <p className="hero-description">
              Discover the finest culinary experiences from top-rated restaurants. 
              From sizzling burgers to delicate sushi, we bring world flavors to your doorstep.
              Order now and enjoy restaurant-quality meals in the comfort of your home.
            </p>
            <Link to="/restaurant"> 
               <button className="order-now-btn" onClick={handleclick}>Order Now</button>
             </Link>
          </div>
          <div className="hero-image">
            <img 
              src={backimg}
              alt="Delicious food assortment"
            />
          </div>
        </div>
      </section>

      
    </div>
     
        </>
    )
}