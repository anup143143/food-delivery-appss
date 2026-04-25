import CategoryList from "../Components/CategoryList";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import { Hero } from "../Components/Hero";
import Reservation from "../Components/Reservation";



export const Home =()=>{

    return(

        <>
     
        <Hero/>
        <CategoryList/>
        <Reservation/>
        <Footer/>
        
        </>
    )
}

export default Home;