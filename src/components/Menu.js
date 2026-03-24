import React from "react";
import "./Menu.css";
import pizzaImage from "../assets/pizza.jpeg"; // Add your images in src/assets
import pastaImage from "../assets/pasta.jpeg";
import chickenImage from "../assets/chicken.jpeg";
import burgerImage from "../assets/burger.jpeg";

function Menu() {
  const items = [
    { name: "Margherita Pizza", price: "₹900", image: pizzaImage },
    { name: "Pasta Alfredo", price: "₹750", image: pastaImage },
    { name: "Grilled Chicken", price: "₹1200", image: chickenImage },
    { name: "Veggie Burger", price: "₹600", image: burgerImage },
    { name: "Paneer Tikka", price: "₹800", image: pizzaImage },
    { name: "Chocolate Lava Cake", price: "₹450", image: pastaImage },
    { name: "Caesar Salad", price: "₹500", image: chickenImage },
    { name: "French Fries", price: "₹350", image: burgerImage },
  ];

  return (
    <section className="menu">
      <h2>Our Menu</h2>
      <div className="menu-items">
        {items.map((item, index) => (
          <div className="menu-item" key={index}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="price">{item.price}</p>
            <button className="order-btn">Order Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;
