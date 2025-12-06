import React from 'react';

const About = () => {
  return (
    <section className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h1 style={{ color: '#F4CE14' }}>Little Lemon</h1>
            <h2 style={{ color: '#495E57' }}>Chicago</h2>
            <p>
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. 
              Velit officia consequat duis enim velit mollit. Exercitation veniam 
              consequat sunt nostrud amet.
            </p>
            <p>
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. 
              Velit officia consequat duis enim velit mollit.
            </p>
          </div>
          
          <div className="about-images">
            <div className="image-stack">
              <div className="image-1"></div>
              <div className="image-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;