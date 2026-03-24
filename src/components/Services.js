import React from "react";
import "./Services.css";

function Services() {
  const servicesList = [
    {
      icon: "🍽️",
      title: "Dine-in Experience",
      description:
        "Enjoy a cozy and elegant environment with freshly prepared meals made with love."
    },
    {
      icon: "🚗",
      title: "Takeaway & Delivery",
      description:
        "Order your favorite dishes online and get them delivered to your doorstep quickly."
    },
    {
      icon: "🎉",
      title: "Catering for Events",
      description:
        "We provide customized catering services for parties, weddings, and corporate events."
    },
    {
      icon: "📱",
      title: "Online Ordering",
      description:
        "Browse our menu and order directly from our website for easy and fast service."
    }
  ];

  return (
    <section className="services">
      <h2>Our Services</h2>
      <p className="services-intro">
        We offer a variety of services to make your dining experience enjoyable and convenient.
      </p>
      <div className="services-container">
        {servicesList.map((service, index) => (
          <div key={index} className="service-item">
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
