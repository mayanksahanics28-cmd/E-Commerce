import React from 'react';

const categories = [
  { id: 1, name: 'Living Room', image: '/src/assets/minimal_living.png' },
  { id: 2, name: 'Jewelry', image: '/src/assets/essential_jewelry.png' },
  { id: 3, name: 'Digital', image: '/src/assets/sleek_tech.png' },
  { id: 4, name: 'Handcrafted', image: '/src/assets/artisan_wood.png' },
];

const Featured = () => {
  return (
    <section id="collection">
      <div className="reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
        <div>
          <h2 style={{ fontSize: '32px' }}>Curated Selections</h2>
          <p style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.5, marginTop: '8px' }}>Timeless quality in every piece</p>
        </div>
        <a href="#all" style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', borderBottom: '1px solid black' }}>Shop All</a>
      </div>

      <div className="grid-categories">
        {categories.map((cat, index) => (
          <div key={cat.id} className="reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
            <div className="category-card">
              <div 
                className="category-img"
                style={{ backgroundImage: `url(${cat.image})` }}
              ></div>
              <div className="category-overlay">
                <span style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>{cat.name}</span>
                <span style={{ fontWeight: 600, fontSize: '12px' }}>Explore &rarr;</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Featured;
