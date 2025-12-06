import React from 'react';

const TestimonialCard = ({ rating, name, review, avatarUrl }) => (
  <article className="testimonial-card">
    <div className="rating">{'★'.repeat(rating)}</div>
    <div className="reviewer-info">
      <div className="avatar">
        <img src={avatarUrl} alt={name} />
      </div>
      <span className="reviewer-name">{name}</span>
    </div>
    <p className="review-text">{review}</p>
  </article>
);

const Testimonials = () => {
  const testimonials = [
    { rating: 5, name: "Name", review: "Review text", avatarUrl: "https://placehold.co/60x60/495E57/FFFFFF?text=AV" },
    { rating: 5, name: "Name", review: "Review text", avatarUrl: "https://placehold.co/60x60/495E57/FFFFFF?text=AV" },
    { rating: 5, name: "Name", review: "Review text", avatarUrl: "https://placehold.co/60x60/495E57/FFFFFF?text=AV" },
    { rating: 5, name: "Name", review: "Review text", avatarUrl: "https://placehold.co/60x60/495E57/FFFFFF?text=AV" },
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        <h2>Testimonials</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;