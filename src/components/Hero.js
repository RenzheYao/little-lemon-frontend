import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 style={{ color: '#F4CE14' }}>Little Lemon</h1>
            <h2 style={{ color: '#EDEFEE' }}>Chicago</h2>
            <p style={{ color: '#EDEFEE' }}>
              Lemon team color at small, complicated outpouring oil, and do alternate 
              temper mistakes if it allows us clean a range of style.
            </p>
            <Link to="/reservations" className="btn-primary">Reserve a table</Link>
          </div>
          
          <div className="hero-image">
            <div className="image-placeholder">
              {/* This will be your hero image */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;