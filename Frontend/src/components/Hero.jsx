import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div 
        className="hero-bg"
        style={{ backgroundImage: 'url("/src/assets/hero_timeless.png")' }}
      ></div>

      <div className="reveal">
        <span className="hero-caption">New Collection 2026</span>
        <h1 className="hero-title font-serif italic">Timeless Elegance</h1>
        <p style={{ maxWidth: '500px', margin: '0 auto', fontSize: '14px', opacity: 0.8, marginBottom: '40px' }}>
          Curating pieces that transcend seasons. Welcome to the new era of minimalism.
        </p>
        <button className="btn-minimal">Discover More</button>
      </div>
    </section>
  );
};

export default Hero;
