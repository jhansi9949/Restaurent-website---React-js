import React from "react";
import "./About.css";
import beefDish from "../assets/beef-dish.jpeg";

function About() {
  return (
    // <section className="about">
    //   <h2>About Us</h2>
    //   <p>
    //     Foodies Restaurant was founded in 2020 with a mission to serve healthy, tasty, 
    //     and affordable food to everyone. Our chefs use the finest ingredients to create 
    //     mouth-watering dishes that satisfy every craving.
    //   </p>
    // </section>


    <div className="about-page">
        <div className="about-container">
      <h1 className="about-title">About Us</h1>

      <section className="about-story">
        <h2>OUR STORY - FROM THE START</h2>
        <p>
          Want to share your story? We would love to read it. This is where you
          can tell the world all about you, who you are, what you do, what
          inspired you to do this, your achievements, and more. People often
          trust organizations they know inside and out.
        </p>
      </section>

      <div className="about-content">
        <img src={beefDish} alt="Delicious beef dish" className="about-image" />

        <div className="about-text">
          <h3>AN ATTRACTIVE SUBHEADING TO CONTINUE</h3>
          <p>
            This is where you can write about your founders, the year you set up
            the business, and how you managed to bring it up all this time. Your
            special moments and achievements can also be listed along with your
            list of services.
          </p>
          <p>
            Make sure you flaunt your strengths and qualities in enticing words
            attracting visitors to read. Tell them all that they ought to know
            and make sure they are impressed by every word you write about
            yourself. Take this as a final opportunity to encourage them to
            scroll further to know you more. Use simple, yet attractive words.
          </p>
        </div>
      </div>
      </div>
    </div>
    
  );
}

export default About;