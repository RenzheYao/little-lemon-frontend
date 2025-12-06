import React from 'react';
import { Link } from 'react-router-dom';

const SpecialCard = ({ title, price, description, imageUrl }) => (
  <article className="special-card">
    <div className="card-image">
      <img src={imageUrl} alt={title} />
    </div>
    
    <div className="card-content">
      <div className="card-header">
        <h3>{title}</h3>
        <span className="price">{price}</span>
      </div>
      <p className="description">{description}</p>
      <div className="card-footer">
        <Link to="/order" className="order-link">Order a delivery 🛵</Link>
      </div>
    </div>
  </article>
);

const Specials = () => {
  const specialItems = [
    { 
      title: "Greek salad", 
      price: "$12.50", 
      description: "The lemona greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
      imageUrl: "https://placehold.co/400x300/495E57/FFFFFF?text=Greek+Salad"
    },
    { 
      title: "Bruschetta", 
      price: "$6.90", 
      description: "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
      imageUrl: "https://placehold.co/400x300/495E57/FFFFFF?text=Bruschetta"
    },
    { 
      title: "Lemon Dessert", 
      price: "$6.00", 
      description: "This comes straight from grandma's recipe book, every last ingredient has been sourced such as authentic as can be imagined.",
      imageUrl: "https://placehold.co/400x300/495E57/FFFFFF?text=Lemon+Dessert"
    },
  ];

  return (
    <section className="specials-section">
      <div className="container">
        <div className="section-header">
          <h2>Specials</h2>
          <Link to="/menu" className="btn-secondary">Online Menu</Link>
        </div>
        
        <div className="specials-grid">
          {specialItems.map((item) => (
            <SpecialCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specials;