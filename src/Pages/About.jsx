import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook,faTwitter,faInstagram,faYoutube} from '@fortawesome/free-brands-svg-icons';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Resturentimg from '../assets/Restaurant interior.jpg';
import chefimg from '../assets/Chef abhi kapoor.jpg';
import chef2img from '../assets/Chef Priya Sharma.jpg';
import chef3img from '../assets/Chef Arjun Patel.jpg';
import chef4img from '../assets/Chef Meena Desai.jpg';
import chef5img from '../assets/Chef vikram.jpg';





export const About = () => {
    const chefs = [
        {
            id: 1,
            name: "Chef Abhi Kapoor",
            specialty: "North Indian Cuisine",
            image: chefimg 
        },
        {
            id: 2,
            name: "Chef Priya Sharma",
            specialty: "South Indian Delicacies",
            image:chef2img
        },
        {
            id: 3,
            name: "Chef Arjun Patel",
            specialty: "Continental Fusion",
            image: chef3img
        },
        {
            id: 4,
            name: "Chef Meena Desai",
            specialty: "Dessert Artistry",
            image: chef4img
        },
        {
            id: 5,
            name: "Chef Vikram Singh",
            specialty: "Tandoor Specialist",
            image: chef5img
        }
    ];

    return (
        <>
            <div className="about-page">
                {/* Hero Section */}
                <section className="about-hero">
                    <h1>About Us</h1>
                    <p className="hero-subtext">
                        Discover the story behind FoodExpress and our passion for authentic flavors
                    </p>
                </section>

                {/* About Section */}
                <section className="about-section">
                    <div className="about-content">
                        <div className="about-text">
                            <h3>Our Journey</h3>
                            <h1>Bringing authentic flavors to your table</h1>
                            <p>
                                Founded in 2010, FoodExpress began as a small family restaurant with a vision to
                                share our love for traditional Indian cuisine. Today, we've grown into a premier
                                dining destination while maintaining our commitment to quality and authenticity.
                            </p>
                            <p>
                                Our recipes are passed down through generations, using only the freshest ingredients
                                and traditional cooking methods to create unforgettable dining experiences.
                            </p>
                        </div>
                        <div className="about-image">
                            <img
                                src={Resturentimg}
                                alt="Restaurant interior"
                            />
                        </div>
                    </div>
                </section>

                {/* Chefs Section */}
                <section className="chefs-section">
                    <h2>Meet Our Master Chefs</h2>
                    <p className="section-subtitle">
                        Our talented chefs bring decades of combined experience to your plate
                    </p>

                    <div className="chefs-grid">
                        {chefs.map(chef => (
                            <div key={chef.id} className="chef-card">
                                <div className="chef-image">
                                    <img src={chef.image} alt={chef.name} />
                                    <div className="social-links">
                                        <a href="#"><FontAwesomeIcon icon={faFacebook} className='social-icon'/></a>
                                                    <a href="#"><FontAwesomeIcon icon={faTwitter} className='social-icon'/></a>
                                                    <a href="#"><FontAwesomeIcon icon={faYoutube} className='social-icon'/></a>
                                                    <a href="#"><FontAwesomeIcon icon={faInstagram} className='social-icon'/></a>
                                    </div>
                                </div>
                                <h3>{chef.name}</h3>
                                <p>{chef.specialty}</p>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
          <Footer/>
        </>
    );
};

export default About;