import React from "react";
import "./Home.css";
import foodImage from "../assets/food.jpeg";

function Home() {
    return (
        // <section className="home">
        //   <h1>Welcome to Foodies Restaurant</h1>
        //   <p>Delicious meals made with love and passion. Experience the taste of happiness!</p>
        //   <button>Explore Menu</button>
        // </section>



        <section className="hero">
            <div className="hero-content">
                <p className="discount">GET 35% DISCOUNT</p>
                <h1> Delicious & Mouth <br /> Watering Taste </h1>
                <p className="subtext"> Best food made by our <a href="#">Passionate Chefs</a> </p> 
                <button className="btn">Book a Table</button> 
                </div>
                 <div className="hero-image">
                     <img src={foodImage} alt="Bowl of noodles and beef" /> 
                     <div className="badge"> SPECIAL MENU <br /> 
                     <span>25% OFF</span> 
                     </div> 
                     </div>
                      </section>);
};
  

export default Home;